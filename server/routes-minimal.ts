import type { Express } from "express";
import { isAuthenticated } from "./replitAuth";
import { storage } from "./storage";

export async function registerRoutes(app: Express) {
  // Basic health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // Auth routes - temporarily without authentication for debugging
  app.get('/api/auth/user', async (req: any, res) => {
    try {
      // Return a mock user for frontend testing
      const mockUser = {
        id: 1,
        externalId: 'debug-user',
        email: 'debug@arbiboard.com',
        username: 'debug-user',
        firstName: 'Debug',
        lastName: 'User',
        plan: 'premium',
        role: 'admin'
      };
      res.json(mockUser);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Dashboard metrics - temporarily without authentication for debugging  
  app.get('/api/dashboard/metrics', async (req: any, res) => {
    try {
      // Return mock metrics for frontend testing
      const metrics = {
        totalProfits: 12567.89,
        winRate: 94.2,
        totalBets: 234,
        activeOpportunities: 47
      };
      res.json(metrics);
    } catch (error) {
      console.error("Error fetching dashboard metrics:", error);
      res.status(500).json({ message: "Failed to fetch metrics" });
    }
  });

  // Bookmakers
  app.get('/api/bookmakers', async (req, res) => {
    try {
      const bookmakers = await storage.getBookmakers();
      res.json(bookmakers);
    } catch (error) {
      console.error("Error fetching bookmakers:", error);
      res.status(500).json({ message: "Failed to fetch bookmakers" });
    }
  });

  // Opportunities  
  app.get('/api/opportunities', async (req, res) => {
    try {
      const opportunities = await storage.getOpportunities();
      res.json(opportunities);
    } catch (error) {
      console.error("Error fetching opportunities:", error);
      res.status(500).json({ message: "Failed to fetch opportunities" });
    }
  });

  console.log("✓ Minimal routes registered successfully");
}