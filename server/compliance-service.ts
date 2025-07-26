import { db } from "./db";
import { 
  users, 
  userConsents, 
  complianceRecords, 
  kycDocuments, 
  geoRestrictions,
  ipWhitelist,
  twoFactorTokens
} from "@shared/schema";
import { eq, and, gte, desc } from "drizzle-orm";
import speakeasy from "speakeasy";
import QRCode from "qrcode";
import { Request, Response, NextFunction } from "express";

export interface ComplianceContext {
  ipAddress: string;
  userAgent: string;
  countryCode?: string;
  userId?: number;
}

export class ComplianceService {

  // GDPR Consent Management
  async recordConsent(userId: number, consentType: 'marketing' | 'analytics' | 'functional' | 'necessary', granted: boolean, context: ComplianceContext): Promise<void> {
    const existing = await db.select()
      .from(userConsents)
      .where(and(
        eq(userConsents.userId, userId),
        eq(userConsents.consentType, consentType)
      ));

    if (existing.length > 0) {
      // Update existing consent
      await db.update(userConsents)
        .set({
          granted,
          grantedAt: granted ? new Date() : null,
          revokedAt: !granted ? new Date() : null,
          ipAddress: context.ipAddress,
          userAgent: context.userAgent,
        })
        .where(and(
          eq(userConsents.userId, userId),
          eq(userConsents.consentType, consentType)
        ));
    } else {
      // Create new consent record
      await db.insert(userConsents).values({
        userId,
        consentType,
        granted,
        grantedAt: granted ? new Date() : null,
        revokedAt: !granted ? new Date() : null,
        ipAddress: context.ipAddress,
        userAgent: context.userAgent,
      });
    }

    // Log compliance action
    await this.logComplianceAction(userId, granted ? 'consent_given' : 'consent_revoked', 
      `${consentType} consent ${granted ? 'granted' : 'revoked'}`, context);
  }

  // Get user consents
  async getUserConsents(userId: number) {
    return await db.select().from(userConsents).where(eq(userConsents.userId, userId));
  }

  // Revoke all consents (data subject request)
  async revokeAllConsents(userId: number, context: ComplianceContext): Promise<void> {
    await db.update(userConsents)
      .set({
        granted: false,
        revokedAt: new Date(),
        ipAddress: context.ipAddress,
        userAgent: context.userAgent,
      })
      .where(eq(userConsents.userId, userId));

    await this.logComplianceAction(userId, 'consent_revoked', 'All consents revoked by user request', context);
  }

  // Log compliance actions
  async logComplianceAction(
    userId: number, 
    action: 'consent_given' | 'consent_revoked' | 'data_export' | 'data_deletion' | 'kyc_submitted' | 'kyc_approved' | 'kyc_rejected',
    details: string,
    context: ComplianceContext,
    adminId?: number
  ): Promise<void> {
    await db.insert(complianceRecords).values({
      userId,
      action,
      details,
      ipAddress: context.ipAddress,
      userAgent: context.userAgent,
      adminId,
    });
  }

  // KYC Document Management
  async uploadKycDocument(userId: number, documentType: string, documentUrl: string, fileName: string, fileSize: number, mimeType: string): Promise<number> {
    const [document] = await db.insert(kycDocuments).values({
      userId,
      documentType,
      documentUrl,
      fileName,
      fileSize,
      mimeType,
      status: 'pending',
    }).returning();

    await this.logComplianceAction(userId, 'kyc_submitted', `${documentType} document uploaded: ${fileName}`, {
      ipAddress: '0.0.0.0', // Will be updated by middleware
      userAgent: 'system',
    });

    return document.id;
  }

  // Review KYC document
  async reviewKycDocument(documentId: number, adminId: number, status: 'approved' | 'rejected', reviewNotes?: string): Promise<void> {
    const [document] = await db.select().from(kycDocuments).where(eq(kycDocuments.id, documentId));
    if (!document) throw new Error('Document not found');

    await db.update(kycDocuments)
      .set({
        status,
        reviewedBy: adminId,
        reviewedAt: new Date(),
        reviewNotes,
      })
      .where(eq(kycDocuments.id, documentId));

    // Update user KYC status
    const userDocuments = await db.select().from(kycDocuments).where(eq(kycDocuments.userId, document.userId));
    const hasApprovedDocs = userDocuments.some(doc => doc.status === 'approved');
    const hasRejectedDocs = userDocuments.some(doc => doc.status === 'rejected');
    const hasPendingDocs = userDocuments.some(doc => doc.status === 'pending');

    let kycStatus: 'not_started' | 'pending' | 'approved' | 'rejected' | 'expired' = 'pending';
    if (hasApprovedDocs && !hasPendingDocs && !hasRejectedDocs) {
      kycStatus = 'approved';
    } else if (hasRejectedDocs) {
      kycStatus = 'rejected';
    }

    await db.update(users)
      .set({ kycStatus })
      .where(eq(users.id, document.userId));

    await this.logComplianceAction(document.userId, status === 'approved' ? 'kyc_approved' : 'kyc_rejected', 
      `Document ${documentId} ${status}: ${reviewNotes || 'No notes'}`, {
        ipAddress: '0.0.0.0',
        userAgent: 'admin',
      }, adminId);
  }

  // Geographic Compliance
  async checkGeoCompliance(countryCode: string): Promise<{ allowed: boolean, restrictions: any }> {
    const [restriction] = await db.select()
      .from(geoRestrictions)
      .where(and(
        eq(geoRestrictions.countryCode, countryCode as any),
        eq(geoRestrictions.isActive, true)
      ));

    if (!restriction) {
      return { allowed: true, restrictions: null };
    }

    return {
      allowed: !restriction.isBlocked,
      restrictions: {
        level: restriction.restrictionLevel,
        allowedFeatures: restriction.allowedFeatures,
        blockedFeatures: restriction.blockedFeatures,
        notes: restriction.complianceNotes,
      }
    };
  }

  // IP Whitelist Management
  async checkIpWhitelist(ipAddress: string): Promise<boolean> {
    const whitelist = await db.select()
      .from(ipWhitelist)
      .where(and(
        eq(ipWhitelist.isActive, true),
        eq(ipWhitelist.ipAddress, ipAddress)
      ));

    return whitelist.length > 0;
  }

  // Two-Factor Authentication
  async setupTwoFactor(userId: number): Promise<{ secret: string, qrCode: string, backupCodes: string[] }> {
    const [user] = await db.select().from(users).where(eq(users.id, userId));
    if (!user) throw new Error('User not found');

    // Generate secret
    const secret = speakeasy.generateSecret({
      name: `TaskFlow (${user.email})`,
      issuer: 'TaskFlow',
      length: 32,
    });

    // Generate QR code
    const qrCode = await QRCode.toDataURL(secret.otpauth_url || '');

    // Generate backup codes
    const backupCodes = Array.from({ length: 8 }, () => 
      Math.random().toString(36).substring(2, 8).toUpperCase()
    );

    // Store secret (encrypted in production)
    await db.update(users)
      .set({ twoFactorSecret: secret.base32 })
      .where(eq(users.id, userId));

    // Store backup codes
    await Promise.all(backupCodes.map(code => 
      db.insert(twoFactorTokens).values({
        userId,
        token: code,
        type: 'backup',
        expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year
      })
    ));

    return {
      secret: secret.base32 || '',
      qrCode,
      backupCodes,
    };
  }

  // Verify 2FA token
  async verifyTwoFactor(userId: number, token: string): Promise<boolean> {
    const [user] = await db.select().from(users).where(eq(users.id, userId));
    if (!user?.twoFactorSecret) return false;

    // Check TOTP token
    const verified = speakeasy.totp.verify({
      secret: user.twoFactorSecret,
      encoding: 'base32',
      token,
      window: 2, // Allow 2 time steps (60 seconds)
    });

    if (verified) return true;

    // Check backup codes
    const [backupToken] = await db.select()
      .from(twoFactorTokens)
      .where(and(
        eq(twoFactorTokens.userId, userId),
        eq(twoFactorTokens.token, token),
        eq(twoFactorTokens.type, 'backup'),
        eq(twoFactorTokens.used, false),
        gte(twoFactorTokens.expiresAt, new Date())
      ));

    if (backupToken) {
      // Mark backup code as used
      await db.update(twoFactorTokens)
        .set({ used: true, usedAt: new Date() })
        .where(eq(twoFactorTokens.id, backupToken.id));
      return true;
    }

    return false;
  }

  // Enable 2FA for user
  async enableTwoFactor(userId: number, verificationToken: string): Promise<boolean> {
    const verified = await this.verifyTwoFactor(userId, verificationToken);
    if (!verified) return false;

    await db.update(users)
      .set({ twoFactorEnabled: true })
      .where(eq(users.id, userId));

    return true;
  }

  // Data Export (GDPR Right to Data Portability)
  async exportUserData(userId: number): Promise<any> {
    const [user] = await db.select().from(users).where(eq(users.id, userId));
    const consents = await db.select().from(userConsents).where(eq(userConsents.userId, userId));
    const complianceHistory = await db.select().from(complianceRecords).where(eq(complianceRecords.userId, userId));
    const kycDocs = await db.select().from(kycDocuments).where(eq(kycDocuments.userId, userId));

    const exportData = {
      user: {
        id: user?.id,
        username: user?.username,
        email: user?.email,
        name: user?.name,
        role: user?.role,
        kycStatus: user?.kycStatus,
        createdAt: user?.createdAt,
      },
      consents,
      complianceHistory,
      kycDocuments: kycDocs.map(doc => ({
        id: doc.id,
        documentType: doc.documentType,
        fileName: doc.fileName,
        status: doc.status,
        createdAt: doc.createdAt,
        // Note: documentUrl excluded for security
      })),
      exportedAt: new Date(),
    };

    await this.logComplianceAction(userId, 'data_export', 'User data exported', {
      ipAddress: '0.0.0.0',
      userAgent: 'system',
    });

    return exportData;
  }

  // Initialize default geo restrictions
  async initializeGeoRestrictions(): Promise<void> {
    try {
      const existingRestrictions = await db.select().from(geoRestrictions);
      if (existingRestrictions.length > 0) return;

      // Default restrictions for common jurisdictions
      const defaultRestrictions = [
        {
          countryCode: 'US' as const,
          isBlocked: false,
          restrictionLevel: 'limited',
          blockedFeatures: ['high_risk_betting'],
          complianceNotes: 'US users subject to state-specific regulations',
        },
        {
          countryCode: 'EU' as const,
          isBlocked: false,
          restrictionLevel: 'none',
          allowedFeatures: ['all'],
          complianceNotes: 'GDPR compliant',
        },
      ];

      await db.insert(geoRestrictions).values(defaultRestrictions);
      console.log('Default geo restrictions initialized');
    } catch (error) {
      console.error('Error initializing geo restrictions:', error);
    }
  }
}

// Middleware for geographic compliance
export function requireGeoAllowed() {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const ipAddress = req.ip || req.connection.remoteAddress || '0.0.0.0';
      
      // In production, use a real IP geolocation service
      const countryCode = req.headers['cf-ipcountry'] as string || 'US'; // Cloudflare header
      
      const complianceService = new ComplianceService();
      const geoCheck = await complianceService.checkGeoCompliance(countryCode);
      
      if (!geoCheck.allowed) {
        return res.status(403).json({
          error: 'Geographic restriction',
          message: 'This service is not available in your region',
          countryCode,
        });
      }

      // Add geo info to request
      (req as any).geoInfo = { countryCode, restrictions: geoCheck.restrictions };
      next();
    } catch (error) {
      console.error('Geo compliance check error:', error);
      next(); // Allow by default on errors
    }
  };
}

// WAF-style middleware for high-risk endpoints
export function wafProtection(riskLevel: 'low' | 'medium' | 'high' = 'medium') {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const ipAddress = req.ip || req.connection.remoteAddress || '0.0.0.0';
      const userAgent = req.headers['user-agent'] || '';
      
      // Check IP whitelist for high-risk operations
      if (riskLevel === 'high') {
        const complianceService = new ComplianceService();
        const isWhitelisted = await complianceService.checkIpWhitelist(ipAddress);
        
        if (!isWhitelisted) {
          return res.status(403).json({
            error: 'Access denied',
            message: 'High-risk operation requires IP whitelisting',
          });
        }
      }

      // Basic WAF rules
      const suspiciousPatterns = [
        /(\||;|&|\$|`|<|>|\{|\})/g, // Command injection
        /(script|javascript|vbscript)/gi, // XSS
        /(union|select|insert|update|delete|drop)/gi, // SQL injection
      ];

      const requestString = JSON.stringify(req.body) + req.url + userAgent;
      const isSuspicious = suspiciousPatterns.some(pattern => pattern.test(requestString));

      if (isSuspicious) {
        console.warn('WAF: Suspicious request blocked', { ipAddress, userAgent, url: req.url });
        return res.status(403).json({
          error: 'Request blocked',
          message: 'Suspicious activity detected',
        });
      }

      next();
    } catch (error) {
      console.error('WAF protection error:', error);
      next(); // Allow by default on errors
    }
  };
}

export const complianceService = new ComplianceService();