import { Router } from 'express';
import { twoFactorAuth } from '../services/twoFactorAuth';
import { storage } from '../storage';
import { z } from 'zod';
import { isAuthenticated } from '../replitAuth';

declare module 'express-session' {
  interface SessionData {
    pendingTwoFactor?: {
      secret: string;
      backupCodes: string[];
    };
  }
}

const router = Router();

// Setup 2FA - Generate secret and QR code
router.post('/setup', isAuthenticated, async (req: any, res) => {
  try {
    const userId = req.user.claims.sub;
    const user = await storage.getUserByExternalId(userId);
    if (!user) {
      return res.status(401).json({ message: 'User not authenticated' });
    }

    // Check if 2FA is already enabled
    if (user.twoFactorEnabled) {
      return res.status(400).json({ message: '2FA is already enabled' });
    }

    // Generate new secret and backup codes
    const { secret, qrCodeUrl, backupCodes } = twoFactorAuth.generateSecret(user.email);
    
    // Generate QR code image
    const qrCodeImage = await twoFactorAuth.generateQRCode(qrCodeUrl);

    // Store encrypted secret and backup codes (temporarily)
    const encryptedSecret = twoFactorAuth.encrypt(secret);
    const encryptedBackupCodes = backupCodes.map(code => twoFactorAuth.encrypt(code));

    // Store in session temporarily until verification
    req.session.pendingTwoFactor = {
      secret: encryptedSecret,
      backupCodes: encryptedBackupCodes
    };

    res.json({
      qrCode: qrCodeImage,
      backupCodes, // Show unencrypted backup codes for user to save
      secret // Manual entry secret for authenticator apps
    });
  } catch (error) {
    console.error('2FA setup error:', error);
    res.status(500).json({ message: 'Failed to setup 2FA' });
  }
});

// Verify 2FA setup
router.post('/verify-setup', isAuthenticated, async (req: any, res) => {
  try {
    const { token } = z.object({ token: z.string().length(6) }).parse(req.body);
    const userId = req.user.claims.sub;
    const user = await storage.getUserByExternalId(userId);
    
    if (!user || !req.session.pendingTwoFactor) {
      return res.status(400).json({ message: 'No pending 2FA setup found' });
    }

    const { secret, backupCodes } = req.session.pendingTwoFactor;
    const decryptedSecret = twoFactorAuth.decrypt(secret);

    // Verify the token
    const isValid = twoFactorAuth.verifyToken(decryptedSecret, token);
    
    if (!isValid) {
      return res.status(400).json({ message: 'Invalid verification code' });
    }

    // Enable 2FA for user
    await storage.updateUser(user.id, {
      twoFactorEnabled: true,
      twoFactorSecret: secret, // Store encrypted
      backupCodes: backupCodes,
      lastTwoFactorAt: new Date()
    });

    // Clear pending setup
    delete req.session.pendingTwoFactor;

    res.json({ message: '2FA enabled successfully' });
  } catch (error) {
    console.error('2FA verification error:', error);
    res.status(500).json({ message: 'Failed to verify 2FA' });
  }
});

// Verify 2FA token for login
router.post('/verify', isAuthenticated, async (req: any, res) => {
  try {
    const { token, isBackupCode = false } = z.object({
      token: z.string(),
      isBackupCode: z.boolean().optional()
    }).parse(req.body);

    const userId = req.user.claims.sub;
    const user = await storage.getUserByExternalId(userId);
    if (!user || !user.twoFactorEnabled) {
      return res.status(400).json({ message: '2FA not enabled' });
    }

    let isValid = false;
    let updatedBackupCodes = user.backupCodes;

    if (isBackupCode) {
      // Verify backup code
      const decryptedBackupCodes = user.backupCodes?.map(code => twoFactorAuth.decrypt(code)) || [];
      const { isValid: backupValid, remainingCodes } = twoFactorAuth.verifyBackupCode(decryptedBackupCodes, token);
      
      if (backupValid) {
        isValid = true;
        // Update remaining backup codes
        updatedBackupCodes = remainingCodes.map(code => twoFactorAuth.encrypt(code));
        await storage.updateUser(user.id, { backupCodes: updatedBackupCodes });
      }
    } else {
      // Verify TOTP token
      const decryptedSecret = twoFactorAuth.decrypt(user.twoFactorSecret!);
      isValid = twoFactorAuth.verifyToken(decryptedSecret, token);
    }

    if (!isValid) {
      return res.status(400).json({ message: 'Invalid verification code' });
    }

    // Update last 2FA verification time
    await storage.updateUser(user.id, { lastTwoFactorAt: new Date() });

    res.json({ 
      message: '2FA verification successful',
      remainingBackupCodes: isBackupCode ? updatedBackupCodes?.length || 0 : user.backupCodes?.length || 0
    });
  } catch (error) {
    console.error('2FA verify error:', error);
    res.status(500).json({ message: 'Failed to verify 2FA' });
  }
});

// Disable 2FA
router.post('/disable', isAuthenticated, async (req: any, res) => {
  try {
    const { password, token } = z.object({
      password: z.string().min(1),
      token: z.string().length(6)
    }).parse(req.body);

    const userId = req.user.claims.sub;
    const user = await storage.getUserByExternalId(userId);
    if (!user || !user.twoFactorEnabled) {
      return res.status(400).json({ message: '2FA not enabled' });
    }

    // Verify current 2FA token before disabling
    const decryptedSecret = twoFactorAuth.decrypt(user.twoFactorSecret!);
    const isValid = twoFactorAuth.verifyToken(decryptedSecret, token);

    if (!isValid) {
      return res.status(400).json({ message: 'Invalid verification code' });
    }

    // Disable 2FA
    await storage.updateUser(user.id, {
      twoFactorEnabled: false,
      twoFactorSecret: null,
      backupCodes: null,
      lastTwoFactorAt: null
    });

    res.json({ message: '2FA disabled successfully' });
  } catch (error) {
    console.error('2FA disable error:', error);
    res.status(500).json({ message: 'Failed to disable 2FA' });
  }
});

// Get 2FA status
router.get('/status', isAuthenticated, async (req: any, res) => {
  try {
    const userId = req.user.claims.sub;
    const user = await storage.getUserByExternalId(userId);
    if (!user) {
      return res.status(401).json({ message: 'User not authenticated' });
    }

    res.json({
      enabled: user.twoFactorEnabled || false,
      lastVerifiedAt: user.lastTwoFactorAt,
      backupCodesRemaining: user.backupCodes?.length || 0
    });
  } catch (error) {
    console.error('2FA status error:', error);
    res.status(500).json({ message: 'Failed to get 2FA status' });
  }
});

// Regenerate backup codes
router.post('/regenerate-backup-codes', isAuthenticated, async (req: any, res) => {
  try {
    const { token } = z.object({ token: z.string().length(6) }).parse(req.body);
    const userId = req.user.claims.sub;
    const user = await storage.getUserByExternalId(userId);

    if (!user || !user.twoFactorEnabled) {
      return res.status(400).json({ message: '2FA not enabled' });
    }

    // Verify current 2FA token
    const decryptedSecret = twoFactorAuth.decrypt(user.twoFactorSecret!);
    const isValid = twoFactorAuth.verifyToken(decryptedSecret, token);

    if (!isValid) {
      return res.status(400).json({ message: 'Invalid verification code' });
    }

    // Generate new backup codes
    const newBackupCodes = twoFactorAuth.generateBackupCodes();
    const encryptedBackupCodes = newBackupCodes.map(code => twoFactorAuth.encrypt(code));

    // Update user
    await storage.updateUser(user.id, { backupCodes: encryptedBackupCodes });

    res.json({ 
      message: 'Backup codes regenerated successfully',
      backupCodes: newBackupCodes // Return unencrypted for user to save
    });
  } catch (error) {
    console.error('Backup codes regeneration error:', error);
    res.status(500).json({ message: 'Failed to regenerate backup codes' });
  }
});

export default router;