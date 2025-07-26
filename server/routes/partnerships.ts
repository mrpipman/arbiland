import type { Express } from "express";
import { standardRateLimit } from "../middleware/rate-limiter";
import { storage } from "../storage";
import crypto from "crypto";

export function registerPartnershipRoutes(app: Express) {
  // Submit partnership application
  app.post("/api/partnerships/apply", standardRateLimit, async (req, res) => {
    try {
      const {
        companyName,
        contactName,
        email,
        phone,
        website,
        businessType,
        expectedVolume,
        useCase,
        integrationTimeline,
        additionalInfo
      } = req.body;

      // Validate required fields
      if (!companyName || !contactName || !email || !businessType || !useCase) {
        return res.status(400).json({
          error: "Missing required fields: companyName, contactName, email, businessType, useCase"
        });
      }

      // Create partnership application
      const application = {
        id: `app_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        companyName,
        contactName,
        email,
        phone: phone || null,
        website: website || null,
        businessType,
        expectedVolume: expectedVolume || null,
        useCase,
        integrationTimeline: integrationTimeline || null,
        additionalInfo: additionalInfo || null,
        status: 'pending_review',
        submittedAt: new Date().toISOString(),
        reviewedAt: null,
        reviewedBy: null,
        notes: null
      };

      // In production, save to database
      console.log('[PARTNERSHIP-API] New application submitted:', application);

      // Send confirmation email to applicant
      // await sendPartnershipConfirmationEmail(email, application);

      // Notify internal team
      // await notifyPartnershipTeam(application);

      res.json({
        success: true,
        applicationId: application.id,
        message: "Partnership application submitted successfully. We'll review it within 48 hours."
      });

    } catch (error) {
      console.error("[PARTNERSHIP-API] Error submitting application:", error);
      res.status(500).json({
        error: "Failed to submit partnership application",
        details: error.message
      });
    }
  });

  // Generate API credentials for approved partners
  app.post("/api/partnerships/:applicationId/approve", standardRateLimit, async (req, res) => {
    try {
      const { applicationId } = req.params;
      const { plan, revenueShare, notes } = req.body;

      // Generate secure API credentials
      const clientId = `client_${crypto.randomBytes(16).toString('hex')}`;
      const clientSecret = crypto.randomBytes(32).toString('hex');
      const apiKey = `ak_${crypto.randomBytes(24).toString('hex')}`;

      // Create partner record
      const partner = {
        id: `partner_${Date.now()}`,
        applicationId,
        clientId,
        clientSecret, // In production, hash this before storing
        apiKey, // In production, hash this before storing
        plan: plan || 'starter',
        revenueShare: parseFloat(revenueShare) || 0.05, // 5% default
        status: 'active',
        createdAt: new Date().toISOString(),
        lastApiCall: null,
        totalApiCalls: 0,
        monthlyApiCalls: 0,
        totalRevenue: 0,
        settings: {
          rateLimitPerMinute: plan === 'enterprise' ? 10000 : plan === 'professional' ? 1000 : 100,
          allowedEndpoints: ['surebets', 'odds', 'calculations'],
          webhookUrl: null,
          ipWhitelist: []
        }
      };

      console.log('[PARTNERSHIP-API] Partner approved:', { 
        applicationId, 
        partnerId: partner.id,
        plan: partner.plan 
      });

      // Send welcome email with credentials
      // await sendPartnerWelcomeEmail(email, partner);

      res.json({
        success: true,
        partner: {
          id: partner.id,
          clientId: partner.clientId,
          clientSecret: partner.clientSecret,
          apiKey: partner.apiKey,
          plan: partner.plan,
          revenueShare: partner.revenueShare
        },
        message: "Partnership approved and API credentials generated"
      });

    } catch (error) {
      console.error("[PARTNERSHIP-API] Error approving partnership:", error);
      res.status(500).json({
        error: "Failed to approve partnership",
        details: error.message
      });
    }
  });

  // Get partner statistics
  app.get("/api/partnerships/stats/:partnerId", standardRateLimit, async (req, res) => {
    try {
      const { partnerId } = req.params;
      const { period = '30d' } = req.query;

      // Mock partner statistics
      const stats = {
        partnerId,
        period,
        apiUsage: {
          totalCalls: 45782,
          monthlyQuota: 100000,
          quotaUsed: 45.78,
          averageResponseTime: 127,
          errorRate: 0.3
        },
        revenue: {
          totalGenerated: 2284.50,
          partnerShare: 228.45,
          lastPayment: {
            amount: 156.30,
            date: "2024-07-15T10:00:00Z",
            status: "paid"
          },
          pendingAmount: 72.15
        },
        topEndpoints: [
          { endpoint: '/api/v1/surebets', calls: 32451, percentage: 70.9 },
          { endpoint: '/api/v1/odds', calls: 9876, percentage: 21.6 },
          { endpoint: '/api/v1/calculations', calls: 3455, percentage: 7.5 }
        ],
        recentActivity: [
          { date: '2024-07-24', calls: 1523, revenue: 76.15 },
          { date: '2024-07-23', calls: 1789, revenue: 89.45 },
          { date: '2024-07-22', calls: 1645, revenue: 82.25 }
        ]
      };

      res.json({
        success: true,
        stats,
        message: "Partner statistics retrieved successfully"
      });

    } catch (error) {
      console.error("[PARTNERSHIP-API] Error fetching partner stats:", error);
      res.status(500).json({
        error: "Failed to fetch partner statistics",
        details: error.message
      });
    }
  });

  // Update partner settings
  app.patch("/api/partnerships/:partnerId/settings", standardRateLimit, async (req, res) => {
    try {
      const { partnerId } = req.params;
      const { webhookUrl, ipWhitelist, allowedEndpoints } = req.body;

      const updatedSettings = {
        webhookUrl: webhookUrl || null,
        ipWhitelist: ipWhitelist || [],
        allowedEndpoints: allowedEndpoints || ['surebets', 'odds', 'calculations'],
        updatedAt: new Date().toISOString()
      };

      console.log('[PARTNERSHIP-API] Partner settings updated:', { partnerId, updatedSettings });

      res.json({
        success: true,
        partnerId,
        settings: updatedSettings,
        message: "Partner settings updated successfully"
      });

    } catch (error) {
      console.error("[PARTNERSHIP-API] Error updating partner settings:", error);
      res.status(500).json({
        error: "Failed to update partner settings",
        details: error.message
      });
    }
  });

  // List partnership applications (admin endpoint)
  app.get("/api/partnerships/applications", standardRateLimit, async (req, res) => {
    try {
      const { status, limit = 50, offset = 0 } = req.query;

      // Mock applications data
      const applications = [
        {
          id: "app_001",
          companyName: "BetTech Solutions",
          contactName: "John Smith",
          email: "john@bettech.com",
          businessType: "betting-platform",
          expectedVolume: "100k-1m",
          status: "pending_review",
          submittedAt: "2024-07-22T14:30:00Z"
        },
        {
          id: "app_002",
          companyName: "Sports Analytics Pro",
          contactName: "Sarah Johnson",
          email: "sarah@sportsanalytics.com",
          businessType: "analytics-provider",
          expectedVolume: "10k-100k",
          status: "approved",
          submittedAt: "2024-07-20T09:15:00Z",
          reviewedAt: "2024-07-21T16:45:00Z"
        }
      ];

      // Filter by status if provided
      const filteredApps = status 
        ? applications.filter(app => app.status === status)
        : applications;

      res.json({
        success: true,
        applications: filteredApps.slice(parseInt(offset), parseInt(offset) + parseInt(limit)),
        total: filteredApps.length,
        message: "Partnership applications retrieved successfully"
      });

    } catch (error) {
      console.error("[PARTNERSHIP-API] Error fetching applications:", error);
      res.status(500).json({
        error: "Failed to fetch partnership applications",
        details: error.message
      });
    }
  });
}
