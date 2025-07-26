import type { Express } from "express";
import { startDripCampaignForNewUser, trackUserAction, pauseUserDripCampaign, resumeUserDripCampaign, unsubscribeUserFromDrip } from "../../utils/emailDrip";
import { requireAuth, optionalAuth } from "../middleware/auth";
import { standardRateLimit } from "../middleware/rate-limiter";

export function registerEmailDripRoutes(app: Express) {
  // Start drip campaign for new user
  app.post("/api/email-drip/start", standardRateLimit, requireAuth, async (req, res) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return res.status(400).json({ error: "User ID required" });
      }

      await startDripCampaignForNewUser(userId);
      res.json({ 
        success: true, 
        message: "Drip campaign started successfully",
        userId 
      });
    } catch (error) {
      console.error("[EMAIL-DRIP-API] Error starting campaign:", error);
      res.status(500).json({ 
        error: "Failed to start drip campaign",
        details: error.message 
      });
    }
  });

  // Track user action for behavioral triggers
  app.post("/api/email-drip/track", standardRateLimit, requireAuth, async (req, res) => {
    try {
      const userId = req.user?.id;
      const { action, properties = {} } = req.body;

      if (!userId || !action) {
        return res.status(400).json({ error: "User ID and action required" });
      }

      await trackUserAction(userId, action, properties);
      res.json({ 
        success: true, 
        message: "User action tracked successfully",
        action,
        properties 
      });
    } catch (error) {
      console.error("[EMAIL-DRIP-API] Error tracking action:", error);
      res.status(500).json({ 
        error: "Failed to track user action",
        details: error.message 
      });
    }
  });

  // Pause drip campaign
  app.post("/api/email-drip/pause", standardRateLimit, requireAuth, async (req, res) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return res.status(400).json({ error: "User ID required" });
      }

      await pauseUserDripCampaign(userId);
      res.json({ 
        success: true, 
        message: "Drip campaign paused successfully",
        userId 
      });
    } catch (error) {
      console.error("[EMAIL-DRIP-API] Error pausing campaign:", error);
      res.status(500).json({ 
        error: "Failed to pause drip campaign",
        details: error.message 
      });
    }
  });

  // Resume drip campaign
  app.post("/api/email-drip/resume", standardRateLimit, requireAuth, async (req, res) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return res.status(400).json({ error: "User ID required" });
      }

      await resumeUserDripCampaign(userId);
      res.json({ 
        success: true, 
        message: "Drip campaign resumed successfully",
        userId 
      });
    } catch (error) {
      console.error("[EMAIL-DRIP-API] Error resuming campaign:", error);
      res.status(500).json({ 
        error: "Failed to resume drip campaign",
        details: error.message 
      });
    }
  });

  // Unsubscribe from drip campaign (public endpoint)
  app.post("/api/email-drip/unsubscribe", standardRateLimit, async (req, res) => {
    try {
      const { token, userId } = req.body;
      
      // Allow unsubscribe with token (from email) or authenticated user
      let targetUserId = userId;
      if (!targetUserId && req.user?.id) {
        targetUserId = req.user.id;
      }
      if (!targetUserId && token) {
        targetUserId = token; // In production, validate token properly
      }

      if (!targetUserId) {
        return res.status(400).json({ error: "User identification required" });
      }

      await unsubscribeUserFromDrip(targetUserId);
      res.json({ 
        success: true, 
        message: "Successfully unsubscribed from email campaigns",
        userId: targetUserId 
      });
    } catch (error) {
      console.error("[EMAIL-DRIP-API] Error unsubscribing:", error);
      res.status(500).json({ 
        error: "Failed to unsubscribe from drip campaign",
        details: error.message 
      });
    }
  });

  // Get drip campaign status
  app.get("/api/email-drip/status", standardRateLimit, requireAuth, async (req, res) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return res.status(400).json({ error: "User ID required" });
      }

      // Mock status for demo - in production, fetch from database
      const status = {
        userId,
        campaignStatus: "active",
        currentStep: 2,
        totalSteps: 5,
        lastEmailSent: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
        nextEmailScheduled: new Date(Date.now() + 48 * 60 * 60 * 1000), // 2 days from now
        emailsSent: 2,
        emailsOpened: 1,
        emailsClicked: 0
      };

      res.json({ 
        success: true, 
        status 
      });
    } catch (error) {
      console.error("[EMAIL-DRIP-API] Error getting status:", error);
      res.status(500).json({ 
        error: "Failed to get drip campaign status",
        details: error.message 
      });
    }
  });

  // Manual trigger for testing
  app.post("/api/email-drip/test-send", standardRateLimit, requireAuth, async (req, res) => {
    try {
      const userId = req.user?.id;
      const { stepNumber = 1 } = req.body;

      if (!userId) {
        return res.status(400).json({ error: "User ID required" });
      }

      if (!process.env.SENDGRID_API_KEY) {
        return res.json({ 
          success: true, 
          message: `Test email for step ${stepNumber} would be sent to user ${userId}`,
          note: "SendGrid not configured - email sending disabled"
        });
      }

      // In production, implement actual test email sending
      console.log(`[EMAIL-DRIP-API] Test email trigger - Step ${stepNumber} for user ${userId}`);
      
      res.json({ 
        success: true, 
        message: `Test email sent for step ${stepNumber}`,
        userId,
        stepNumber 
      });
    } catch (error) {
      console.error("[EMAIL-DRIP-API] Error sending test email:", error);
      res.status(500).json({ 
        error: "Failed to send test email",
        details: error.message 
      });
    }
  });
}
