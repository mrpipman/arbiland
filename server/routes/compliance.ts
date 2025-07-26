import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import speakeasy from 'speakeasy';
import QRCode from 'qrcode';
import { z } from 'zod';
import type { IStorage } from '../storage';
import type { 
  InsertComplianceRecord, 
  InsertKycDocument, 
  InsertTwoFactorAuth,
  ComplianceRecord,
  KycDocument,
  TwoFactorAuth
} from '@shared/schema';

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(process.cwd(), 'uploads', 'kyc');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, `${file.fieldname}-${uniqueSuffix}${path.extname(file.originalname)}`);
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only JPEG, PNG, GIF, and PDF files are allowed.'));
    }
  }
});

// Validation schemas
const kycSubmissionSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  dateOfBirth: z.string().min(1, 'Date of birth is required'),
  address: z.string().min(10, 'Full address is required'),
  phoneNumber: z.string().min(10, 'Valid phone number is required'),
  nationality: z.string().min(1, 'Nationality is required'),
  occupation: z.string().min(1, 'Occupation is required'),
});

const twoFactorSetupSchema = z.object({
  method: z.enum(['totp', 'sms']),
  phoneNumber: z.string().optional(),
});

const twoFactorVerifySchema = z.object({
  token: z.string().length(6, 'Token must be 6 digits'),
  backupCode: z.string().optional(),
});

export function createComplianceRoutes(storage: IStorage) {
  const router = express.Router();

  // Get user's KYC status and compliance records
  router.get('/status/:userId', async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      if (isNaN(userId)) {
        return res.status(400).json({ error: 'Invalid user ID' });
      }

      // Get user info with KYC status
      const user = await storage.getUserById(userId);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      // Get compliance records
      const complianceRecords = await storage.getComplianceRecords(userId);
      const kycDocuments = await storage.getKycDocuments(userId);
      const twoFactorAuth = await storage.getTwoFactorAuth(userId);

      // Calculate completion percentage
      let completionPercentage = 0;
      const requiredDocuments = ['passport', 'utility_bill'];
      const uploadedDocTypes = kycDocuments.map(doc => doc.documentType);
      
      if (user.kycStatus === 'approved') {
        completionPercentage = 100;
      } else {
        const basicInfoComplete = complianceRecords.some(r => r.recordType === 'kyc_submitted');
        const documentsComplete = requiredDocuments.every(type => uploadedDocTypes.includes(type));
        
        if (basicInfoComplete) completionPercentage += 40;
        if (documentsComplete) completionPercentage += 40;
        if (twoFactorAuth?.isEnabled) completionPercentage += 20;
      }

      res.json({
        success: true,
        compliance: {
          kycStatus: user.kycStatus,
          twoFactorEnabled: user.twoFactorEnabled,
          completionPercentage,
          complianceRecords,
          kycDocuments: kycDocuments.map(doc => ({
            ...doc,
            filePath: undefined, // Don't expose file paths
          })),
          twoFactorAuth: twoFactorAuth ? {
            ...twoFactorAuth,
            secret: undefined, // Don't expose secret
            backupCodes: undefined, // Don't expose backup codes
          } : null,
        }
      });

    } catch (error) {
      console.error('[COMPLIANCE] Status fetch error:', error);
      res.status(500).json({ error: 'Failed to fetch compliance status' });
    }
  });

  // Submit KYC information
  router.post('/kyc/submit', async (req, res) => {
    try {
      const userId = req.body.userId;
      if (!userId) {
        return res.status(400).json({ error: 'User ID is required' });
      }

      const validatedData = kycSubmissionSchema.parse(req.body);

      // Create compliance record
      const complianceRecord: InsertComplianceRecord = {
        userId,
        recordType: 'kyc_submitted',
        status: 'pending',
        submissionData: validatedData,
        documentPaths: [],
        riskScore: 25, // Initial risk score
      };

      await storage.createComplianceRecord(complianceRecord);

      // Update user KYC status
      await storage.updateUserKycStatus(userId, 'pending');

      // Log the action
      console.log(`[COMPLIANCE] KYC submitted for user ${userId}`);

      res.json({
        success: true,
        message: 'KYC information submitted successfully',
        nextStep: 'Please upload required identity documents'
      });

    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          error: 'Validation failed', 
          details: error.errors 
        });
      }
      
      console.error('[COMPLIANCE] KYC submission error:', error);
      res.status(500).json({ error: 'Failed to submit KYC information' });
    }
  });

  // Upload KYC documents
  router.post('/kyc/upload', upload.fields([
    { name: 'passport', maxCount: 1 },
    { name: 'drivers_license', maxCount: 1 },
    { name: 'national_id', maxCount: 1 },
    { name: 'utility_bill', maxCount: 1 },
    { name: 'bank_statement', maxCount: 1 },
  ]), async (req, res) => {
    try {
      const userId = parseInt(req.body.userId);
      if (isNaN(userId)) {
        return res.status(400).json({ error: 'Invalid user ID' });
      }

      const files = req.files as { [fieldname: string]: Express.Multer.File[] };
      if (!files || Object.keys(files).length === 0) {
        return res.status(400).json({ error: 'No files uploaded' });
      }

      const uploadedDocuments: InsertKycDocument[] = [];

      // Process each uploaded file
      for (const [documentType, fileArray] of Object.entries(files)) {
        const file = fileArray[0];
        
        const kycDocument: InsertKycDocument = {
          userId,
          documentType,
          fileName: file.originalname,
          filePath: file.path,
          fileSize: file.size,
          mimeType: file.mimetype,
          verificationStatus: 'pending',
        };

        await storage.createKycDocument(kycDocument);
        uploadedDocuments.push(kycDocument);
      }

      // Create compliance record for document upload
      const complianceRecord: InsertComplianceRecord = {
        userId,
        recordType: 'document_uploaded',
        status: 'pending',
        submissionData: {
          documentsUploaded: uploadedDocuments.length,
          documentTypes: Object.keys(files),
        },
        documentPaths: uploadedDocuments.map(doc => doc.filePath),
      };

      await storage.createComplianceRecord(complianceRecord);

      console.log(`[COMPLIANCE] ${uploadedDocuments.length} documents uploaded for user ${userId}`);

      res.json({
        success: true,
        message: `${uploadedDocuments.length} documents uploaded successfully`,
        documentsUploaded: uploadedDocuments.length,
        status: 'Documents are being reviewed by our compliance team'
      });

    } catch (error) {
      console.error('[COMPLIANCE] Document upload error:', error);
      res.status(500).json({ error: 'Failed to upload documents' });
    }
  });

  // Setup 2FA
  router.post('/2fa/setup', async (req, res) => {
    try {
      const userId = req.body.userId;
      if (!userId) {
        return res.status(400).json({ error: 'User ID is required' });
      }

      const { method, phoneNumber } = twoFactorSetupSchema.parse(req.body);

      if (method === 'sms' && !phoneNumber) {
        return res.status(400).json({ error: 'Phone number required for SMS 2FA' });
      }

      // Check if 2FA already exists
      const existing2FA = await storage.getTwoFactorAuth(userId);
      if (existing2FA?.isEnabled) {
        return res.status(400).json({ error: '2FA is already enabled for this account' });
      }

      // Generate TOTP secret
      const secret = speakeasy.generateSecret({
        name: 'TaskFlow Sports Betting',
        account: `user_${userId}`,
        length: 32,
      });

      // Generate backup codes
      const backupCodes = Array.from({ length: 8 }, () => 
        Math.random().toString(36).substring(2, 8).toUpperCase()
      );

      // Save 2FA settings
      const twoFactorAuth: InsertTwoFactorAuth = {
        userId,
        isEnabled: false, // Will be enabled after verification
        secret: secret.base32,
        backupCodes,
        method,
        phoneNumber,
      };

      await storage.createOrUpdateTwoFactorAuth(twoFactorAuth);

      // Generate QR code for TOTP setup
      const qrCodeUrl = speakeasy.otpauthURL({
        secret: secret.base32,
        label: `TaskFlow:user_${userId}`,
        issuer: 'TaskFlow Sports Betting',
        encoding: 'base32',
      });

      const qrCodeDataUrl = await QRCode.toDataURL(qrCodeUrl);

      res.json({
        success: true,
        setup: {
          secret: secret.base32,
          qrCode: qrCodeDataUrl,
          backupCodes,
          method,
          message: 'Please scan the QR code with your authenticator app and verify with a token'
        }
      });

    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          error: 'Validation failed', 
          details: error.errors 
        });
      }
      
      console.error('[COMPLIANCE] 2FA setup error:', error);
      res.status(500).json({ error: 'Failed to setup 2FA' });
    }
  });

  // Verify and enable 2FA
  router.post('/2fa/verify', async (req, res) => {
    try {
      const userId = req.body.userId;
      if (!userId) {
        return res.status(400).json({ error: 'User ID is required' });
      }

      const { token, backupCode } = twoFactorVerifySchema.parse(req.body);

      const twoFactorAuth = await storage.getTwoFactorAuth(userId);
      if (!twoFactorAuth) {
        return res.status(404).json({ error: '2FA not setup for this account' });
      }

      let isValid = false;

      if (backupCode) {
        // Verify backup code
        isValid = twoFactorAuth.backupCodes?.includes(backupCode) || false;
        
        if (isValid) {
          // Remove used backup code
          const updatedBackupCodes = twoFactorAuth.backupCodes?.filter(code => code !== backupCode) || [];
          await storage.updateTwoFactorAuth(userId, { backupCodes: updatedBackupCodes });
        }
      } else {
        // Verify TOTP token
        isValid = speakeasy.totp.verify({
          secret: twoFactorAuth.secret!,
          encoding: 'base32',
          token,
          window: 2, // Allow 2 time windows (60 seconds)
        });
      }

      if (!isValid) {
        return res.status(400).json({ error: 'Invalid verification code' });
      }

      // Enable 2FA
      await storage.updateTwoFactorAuth(userId, {
        isEnabled: true,
        enabledAt: new Date(),
        lastUsed: new Date(),
      });

      // Update user's 2FA status
      await storage.updateUserTwoFactorStatus(userId, true);

      // Create compliance record
      const complianceRecord: InsertComplianceRecord = {
        userId,
        recordType: 'verification_completed',
        status: 'approved',
        submissionData: {
          verificationType: '2fa_enabled',
          method: twoFactorAuth.method,
        },
      };

      await storage.createComplianceRecord(complianceRecord);

      console.log(`[COMPLIANCE] 2FA enabled for user ${userId}`);

      res.json({
        success: true,
        message: '2FA has been successfully enabled for your account',
        backupCodesRemaining: twoFactorAuth.backupCodes?.filter(code => code !== backupCode).length || 0,
      });

    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          error: 'Validation failed', 
          details: error.errors 
        });
      }
      
      console.error('[COMPLIANCE] 2FA verification error:', error);
      res.status(500).json({ error: 'Failed to verify 2FA' });
    }
  });

  // Disable 2FA (requires current verification)
  router.post('/2fa/disable', async (req, res) => {
    try {
      const userId = req.body.userId;
      const { token, backupCode } = req.body;

      if (!userId) {
        return res.status(400).json({ error: 'User ID is required' });
      }

      if (!token && !backupCode) {
        return res.status(400).json({ error: 'Verification token or backup code required' });
      }

      const twoFactorAuth = await storage.getTwoFactorAuth(userId);
      if (!twoFactorAuth?.isEnabled) {
        return res.status(400).json({ error: '2FA is not enabled for this account' });
      }

      // Verify current token/backup code before disabling
      let isValid = false;

      if (backupCode) {
        isValid = twoFactorAuth.backupCodes?.includes(backupCode) || false;
      } else {
        isValid = speakeasy.totp.verify({
          secret: twoFactorAuth.secret!,
          encoding: 'base32',
          token,
          window: 2,
        });
      }

      if (!isValid) {
        return res.status(400).json({ error: 'Invalid verification code' });
      }

      // Disable 2FA
      await storage.updateTwoFactorAuth(userId, { isEnabled: false });
      await storage.updateUserTwoFactorStatus(userId, false);

      console.log(`[COMPLIANCE] 2FA disabled for user ${userId}`);

      res.json({
        success: true,
        message: '2FA has been disabled for your account',
      });

    } catch (error) {
      console.error('[COMPLIANCE] 2FA disable error:', error);
      res.status(500).json({ error: 'Failed to disable 2FA' });
    }
  });

  // Admin: Review KYC submissions
  router.get('/admin/kyc/pending', async (req, res) => {
    try {
      const pendingRecords = await storage.getPendingKycRecords();
      
      res.json({
        success: true,
        pendingReviews: pendingRecords.length,
        records: pendingRecords,
      });

    } catch (error) {
      console.error('[COMPLIANCE] Admin KYC fetch error:', error);
      res.status(500).json({ error: 'Failed to fetch pending KYC records' });
    }
  });

  // Admin: Approve/Reject KYC
  router.post('/admin/kyc/review', async (req, res) => {
    try {
      const { recordId, action, notes, reviewedBy } = req.body;

      if (!['approve', 'reject'].includes(action)) {
        return res.status(400).json({ error: 'Action must be approve or reject' });
      }

      const record = await storage.getComplianceRecordById(recordId);
      if (!record) {
        return res.status(404).json({ error: 'Compliance record not found' });
      }

      // Update compliance record
      await storage.updateComplianceRecord(recordId, {
        status: action === 'approve' ? 'approved' : 'rejected',
        verificationNotes: notes,
        reviewedBy,
        reviewedAt: new Date(),
      });

      // Update user KYC status
      const newKycStatus = action === 'approve' ? 'approved' : 'rejected';
      await storage.updateUserKycStatus(record.userId, newKycStatus);

      console.log(`[COMPLIANCE] KYC ${action}d for user ${record.userId} by admin ${reviewedBy}`);

      res.json({
        success: true,
        message: `KYC has been ${action}d`,
        newStatus: newKycStatus,
      });

    } catch (error) {
      console.error('[COMPLIANCE] Admin KYC review error:', error);
      res.status(500).json({ error: 'Failed to review KYC submission' });
    }
  });

  return router;
}