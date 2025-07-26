import type { Express } from "express";
import { standardRateLimit } from "../middleware/rate-limiter";

export function registerPWARoutes(app: Express) {
  // Track PWA installation
  app.post("/api/pwa/track-install", standardRateLimit, async (req, res) => {
    try {
      const { deviceType, browserType, installationMethod, userAgent, ipAddress } = req.body;
      
      const installation = {
        id: `pwa_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        userId: req.user?.id || null,
        deviceType: deviceType || "unknown",
        browserType: browserType || "unknown", 
        installationMethod: installationMethod || "unknown",
        installedAt: new Date().toISOString(),
        userAgent: userAgent || req.headers['user-agent'],
        ipAddress: ipAddress || req.ip,
        country: req.headers['cf-ipcountry'] || null,
        lastActiveAt: new Date().toISOString()
      };

      console.log('[PWA-TRACKING] Installation tracked:', installation);

      // In production, save to database
      // await storage.createPWAInstallation(installation);

      res.json({
        success: true,
        installationId: installation.id,
        message: "PWA installation tracked successfully"
      });

    } catch (error) {
      console.error("[PWA-API] Error tracking installation:", error);
      res.status(500).json({
        error: "Failed to track PWA installation",
        details: error.message
      });
    }
  });

  // Get PWA installation statistics
  app.get("/api/pwa/stats", standardRateLimit, async (req, res) => {
    try {
      const { period = '30d' } = req.query;

      // Mock PWA statistics
      const stats = {
        period,
        totalInstallations: 2547,
        activeInstallations: 1923,
        installationsByDevice: {
          mobile: 1456, // 57.2%
          desktop: 876,  // 34.4%
          tablet: 215    // 8.4%
        },
        installationsByBrowser: {
          chrome: 1834,  // 72.0%
          safari: 458,   // 18.0%
          edge: 178,     // 7.0%
          firefox: 77    // 3.0%
        },
        installationsByMethod: {
          banner: 1528,  // 60.0%
          manual: 764,   // 30.0%
          shortcut: 255  // 10.0%
        },
        retention: {
          '1day': 89.5,
          '7day': 67.8,
          '30day': 45.2
        },
        recentInstallations: [
          { date: '2024-07-24', count: 23 },
          { date: '2024-07-23', count: 31 },
          { date: '2024-07-22', count: 28 },
          { date: '2024-07-21', count: 19 },
          { date: '2024-07-20', count: 35 }
        ]
      };

      res.json({
        success: true,
        stats,
        message: "PWA statistics retrieved successfully"
      });

    } catch (error) {
      console.error("[PWA-API] Error fetching stats:", error);
      res.status(500).json({
        error: "Failed to fetch PWA statistics",
        details: error.message
      });
    }
  });

  // Update PWA last active timestamp
  app.post("/api/pwa/heartbeat", standardRateLimit, async (req, res) => {
    try {
      const { installationId } = req.body;
      
      if (!installationId) {
        return res.status(400).json({
          error: "Installation ID is required"
        });
      }

      const heartbeat = {
        installationId,
        timestamp: new Date().toISOString(),
        userAgent: req.headers['user-agent'],
        ipAddress: req.ip
      };

      console.log('[PWA-HEARTBEAT]', heartbeat);

      // In production, update lastActiveAt in database
      // await storage.updatePWAInstallationActivity(installationId, heartbeat.timestamp);

      res.json({
        success: true,
        message: "PWA heartbeat recorded"
      });

    } catch (error) {
      console.error("[PWA-API] Error recording heartbeat:", error);
      res.status(500).json({
        error: "Failed to record PWA heartbeat",
        details: error.message
      });
    }
  });

  // Get PWA configuration
  app.get("/api/pwa/config", async (req, res) => {
    try {
      const config = {
        name: "ArbiBoard - Sports Arbitrage Platform",
        shortName: "ArbiBoard",
        description: "Professional sports arbitrage betting platform with real-time opportunities",
        version: "1.2.0",
        features: {
          offlineSupport: true,
          pushNotifications: true,
          backgroundSync: true,
          installPrompt: true
        },
        installation: {
          bannerEnabled: true,
          dismissCooldown: 72, // hours
          retryDelay: 3 // seconds
        },
        icons: {
          sizes: [72, 96, 128, 144, 152, 192, 384, 512],
          formats: ["png"]
        }
      };

      res.json({
        success: true,
        config,
        message: "PWA configuration retrieved successfully"
      });

    } catch (error) {
      console.error("[PWA-API] Error fetching config:", error);
      res.status(500).json({
        error: "Failed to fetch PWA configuration",
        details: error.message
      });
    }
  });
}
