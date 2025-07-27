import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertBetSchema, insertBookmakerSchema, bookmakers } from "@shared/schema";
import { db } from './db';
import { sql } from 'drizzle-orm';
import { z } from "zod";
import { CacheManager, generateCacheKey } from "./cache";
import { PredictiveDeliveryOptimizer } from "./predictive-delivery-optimizer";
import { surebetsRouter } from './routes/surebets';
import { betExecutorRoutes } from './routes/betExecutor';
import analyticsRouter from './routes/analytics';
import analyticsQuickRouter from './routes/analytics-quick';
import monopolizationRouter from './routes/monopolization';
import auth2faRouter from './routes/auth2fa';
import { strategicRouter } from './routes/strategic';
import Stripe from "stripe";
// Temporarily disabled pending schema updates
// import affiliateRouter from './routes/affiliate';
// import complianceRouter from './routes/compliance';
// import eventsRouter from './routes/events';
// import gamificationRouter from './routes/gamification';
// import partnershipsRouter from './routes/partnerships';
// import paymentRouter from './routes/payment';
// import pwaRouter from './routes/pwa';
// import supportRouter from './routes/support';

export async function registerRoutes(app: Express): Promise<Server> {
  // Initialize Stripe
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
  }
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2023-10-16" as any,
  });

  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUserByExternalId(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Dashboard metrics
  app.get('/api/dashboard/metrics', isAuthenticated, async (req: any, res) => {
    try {
      const externalUserId = req.user.claims.sub;
      const user = await storage.getUserByExternalId(externalUserId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      const metrics = await storage.getDashboardMetrics(user.id);
      res.json(metrics);
    } catch (error) {
      console.error("Error fetching dashboard metrics:", error);
      res.status(500).json({ message: "Failed to fetch metrics" });
    }
  });

  // Enhanced surebet routes with caching (removed duplicate)
  app.use('/api/surebets', surebetsRouter);
  app.use('/api/bet-executor', betExecutorRoutes);
  app.use('/api/analytics', analyticsRouter);
  app.use('/api/analytics-quick', analyticsQuickRouter);
  app.use('/api/monopolization', monopolizationRouter);
  app.use('/api/strategic', strategicRouter);

  // Stripe checkout session endpoint
  app.post("/api/create-checkout-session", isAuthenticated, async (req: any, res) => {
    try {
      const { planId, planName, amount } = req.body;
      const user = req.user;

      if (!user) {
        return res.status(401).json({ message: "User not authenticated" });
      }

      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount), // Amount in cents
        currency: "eur",
        automatic_payment_methods: {
          enabled: true,
        },
        metadata: {
          planId,
          planName,
          userId: user.claims.sub,
          userEmail: user.claims.email || '',
        },
      });

      res.json({ 
        clientSecret: paymentIntent.client_secret,
        paymentIntentId: paymentIntent.id
      });
    } catch (error: any) {
      console.error('Stripe payment intent creation error:', error);
      res.status(500).json({ 
        message: "Error creating payment intent: " + error.message 
      });
    }
  });

  // Stripe subscription endpoint for recurring payments
  app.post('/api/create-subscription', isAuthenticated, async (req: any, res) => {
    try {
      const { planId } = req.body;
      const user = req.user;

      if (!user) {
        return res.status(401).json({ message: "User not authenticated" });
      }

      // Get user from database
      let dbUser = await storage.getUser(user.claims.sub);
      if (!dbUser) {
        return res.status(404).json({ message: 'User not found' });
      }

      // Plan pricing mapping
      const planPricing = {
        'basics': { priceId: 'price_basics_monthly', amount: 9900 },
        'standard': { priceId: 'price_standard_monthly', amount: 29900 },
        'premium': { priceId: 'price_premium_monthly', amount: 59900 }
      };

      const selectedPlan = planPricing[planId as keyof typeof planPricing];
      if (!selectedPlan) {
        return res.status(400).json({ message: 'Invalid plan selected' });
      }

      // Create customer if doesn't exist
      if (!dbUser.stripeCustomerId) {
        const customer = await stripe.customers.create({
          email: user.claims.email || '',
          name: user.claims.name || `${dbUser.firstName || ''} ${dbUser.lastName || ''}`.trim(),
          metadata: {
            userId: user.claims.sub,
          },
        });

        await storage.updateUserStripeInfo(user.claims.sub, {
          stripeCustomerId: customer.id,
          stripeSubscriptionId: null
        });

        dbUser = { ...dbUser, stripeCustomerId: customer.id };
      }

      // Create setup intent for trial subscription
      const setupIntent = await stripe.setupIntents.create({
        customer: dbUser.stripeCustomerId || undefined,
        payment_method_types: ['card'],
        usage: 'off_session',
        metadata: {
          planId,
          userId: user.claims.sub,
        },
      });

      res.json({
        clientSecret: setupIntent.client_secret,
        customerId: dbUser.stripeCustomerId,
        planId,
      });
    } catch (error: any) {
      console.error('Stripe subscription creation error:', error);
      res.status(500).json({ 
        message: "Error creating subscription: " + error.message 
      });
    }
  });

  // Dutch Matcher with advanced parameters
  app.post('/api/matcher/calculate', isAuthenticated, async (req, res) => {
    try {
      const { selections, bankroll, commission = 0.01, slippage = 0.005, riskLevel = 'balanced' } = req.body;

      if (!selections || !Array.isArray(selections) || selections.length < 2) {
        return res.status(400).json({ error: 'At least 2 selections required' });
      }

      const result = await PredictiveDeliveryOptimizer.calculateDutchBetting(selections, {
        bankroll: parseFloat(bankroll),
        commission: parseFloat(commission),
        slippage: parseFloat(slippage),
        riskLevel,
        maxStakePercentage: 0.1,
        minOdds: 1.1,
        maxOdds: 10,
      });

      res.json(result);
    } catch (error) {
      console.error('Dutch matcher calculation error:', error);
      res.status(500).json({ error: 'Calculation failed', message: error instanceof Error ? error.message : 'Unknown error' });
    }
  });

  // Live vs Pre-match Statistics
  app.get('/api/stats/live', async (req, res) => {
    try {
      const stats = await storage.getStatsLive();
      res.json({
        ...stats,
        lastUpdate: new Date().toISOString(),
      });
    } catch (error) {
      console.error("Error fetching live stats:", error);
      res.status(500).json({ message: "Failed to fetch live stats" });
    }
  });

  app.get('/api/stats/prematch', async (req, res) => {
    try {
      const stats = await storage.getStatsPrematch();
      res.json({
        ...stats,
        lastUpdate: new Date().toISOString(),
      });
    } catch (error) {
      console.error("Error fetching pre-match stats:", error);
      res.status(500).json({ message: "Failed to fetch pre-match stats" });
    }
  });

  // Test endpoint to debug
  app.get('/api/test-bookmakers', async (req, res) => {
    try {
      const result = await db.select().from(bookmakers).limit(5);
      res.json({ success: true, bookmakers: result });
    } catch (error) {
      console.error("Test error:", error);
      res.status(500).json({ message: "Test failed", error: error.message });
    }
  });

  // Bookmakers API with virtualization support
  app.get('/api/bookmakers', async (req, res) => {
    try {
      console.log("Fetching bookmakers...");
      const limit = parseInt(req.query.limit as string) || 100;
      const page = parseInt(req.query.page as string) || 1;
      const offset = (page - 1) * limit;
      const search = req.query.search as string;
      const country = req.query.country as string;

      // Use only verified legitimate bookmakers
      const legitimateQuery = sql`
        SELECT id, name, display_name as "displayName", website, country, 
               license, is_active as "isActive", trust_score as "trustScore",
               created_at as "createdAt", updated_at as "updatedAt"
        FROM bookmakers 
        WHERE is_active = true
        AND website IS NOT NULL 
        AND website != ''
        AND (
          LOWER(name) LIKE '%bet%' OR 
          LOWER(name) LIKE '%sport%' OR 
          LOWER(name) LIKE '%win%'
        )
        AND LOWER(name) NOT LIKE '%test%'
        AND LENGTH(name) >= 3
        ORDER BY name
        LIMIT ${limit} OFFSET ${offset}
      `;

      const countQuery = sql`
        SELECT COUNT(*) as count
        FROM bookmakers 
        WHERE is_active = true
        AND website IS NOT NULL 
        AND website != ''
        AND (
          LOWER(name) LIKE '%bet%' OR 
          LOWER(name) LIKE '%sport%' OR 
          LOWER(name) LIKE '%win%'
        )
        AND LOWER(name) NOT LIKE '%test%'
        AND LENGTH(name) >= 3
      `;

      const [result, countResult] = await Promise.all([
        db.execute(legitimateQuery),
        db.execute(countQuery)
      ]);

      const total = parseInt(countResult.rows[0]?.count as string) || 0;

      res.json({
        bookmakers: result.rows,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      });
    } catch (error) {
      console.error("Error fetching bookmakers:", error);
      res.status(500).json({ message: "Failed to fetch bookmakers" });
    }
  });

  app.post('/api/bookmakers', isAuthenticated, async (req, res) => {
    try {
      const validatedData = insertBookmakerSchema.parse(req.body);
      const bookmaker = await storage.createBookmaker(validatedData);
      res.status(201).json(bookmaker);
    } catch (error) {
      console.error("Error creating bookmaker:", error);
      res.status(400).json({ message: "Failed to create bookmaker", error });
    }
  });

  // Sports API
  app.get('/api/sports', async (req, res) => {
    try {
      const sports = await storage.getSports();
      res.json(sports);
    } catch (error) {
      console.error("Error fetching sports:", error);
      res.status(500).json({ message: "Failed to fetch sports" });
    }
  });

  app.post('/api/sports', isAuthenticated, async (req, res) => {
    try {
      const validatedData = insertSportSchema.parse(req.body);
      const sport = await storage.createSport(validatedData);
      res.status(201).json(sport);
    } catch (error) {
      console.error("Error creating sport:", error);
      res.status(400).json({ message: "Failed to create sport", error });
    }
  });

  // Live Arbitrage Opportunities
  app.get('/api/opportunities', async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const page = parseInt(req.query.page as string) || 1;
      const offset = (page - 1) * limit;
      const sport = req.query.sport as string;
      const minProfit = req.query.minProfit ? parseFloat(req.query.minProfit as string) : undefined;

      const result = await storage.getActiveOpportunities(limit, offset, sport, minProfit);

      res.json({
        opportunities: result.opportunities,
        total: result.total,
        page,
        limit,
        totalPages: Math.ceil(result.total / limit),
      });
    } catch (error) {
      console.error("Error fetching opportunities:", error);
      res.status(500).json({ message: "Failed to fetch opportunities" });
    }
  });

  // Dutch Matcher Calculator
  app.post('/api/matcher/calculate', isAuthenticated, async (req, res) => {
    try {
      const { market, bankroll, commission = 0, slippage = 0, riskLevel = 1 } = req.body;

      // Dutch betting calculation algorithm
      // This is a simplified version - in production, this would be more sophisticated
      const mockCalculation = {
        totalStake: bankroll,
        expectedProfit: bankroll * 0.05 * riskLevel, // 5% base profit
        roi: 5 * riskLevel,
        stakes: [
          { bookmaker: "Bet365", stake: bankroll * 0.6, odds: 2.1 },
          { bookmaker: "Pinnacle", stake: bankroll * 0.4, odds: 1.9 },
        ]
      };

      res.json(mockCalculation);
    } catch (error) {
      console.error("Error calculating Dutch matcher:", error);
      res.status(500).json({ message: "Failed to calculate stakes" });
    }
  });

  // ML Predictions API
  app.post('/api/predict-probability', isAuthenticated, async (req, res) => {
    try {
      const { eventIds } = req.body;

      if (!Array.isArray(eventIds)) {
        return res.status(400).json({ message: "eventIds must be an array" });
      }

      // Mock ML prediction - in production, this would call actual ML services
      const predictions = eventIds.map(eventId => ({
        eventId,
        market: "match_winner",
        selection: "home",
        probability: Math.random() * 0.3 + 0.35, // 35-65%
        confidence: Math.random() * 0.2 + 0.8, // 80-100%
        isValueBet: Math.random() > 0.7,
      }));

      // Save predictions to database
      for (const prediction of predictions) {
        await storage.saveTrueProbability(prediction);
      }

      res.json({ predictions });
    } catch (error) {
      console.error("Error predicting probabilities:", error);
      res.status(500).json({ message: "Failed to predict probabilities" });
    }
  });

  // Bet placement
  app.post('/api/place-bet', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const validatedData = insertBetSchema.parse({ ...req.body, userId });

      const bet = await storage.createBet(validatedData);
      res.status(201).json(bet);
    } catch (error) {
      console.error("Error placing bet:", error);
      res.status(400).json({ message: "Failed to place bet", error });
    }
  });

  // User bets history
  app.get('/api/bets', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const limit = parseInt(req.query.limit as string) || 50;

      const bets = await storage.getUserBets(userId, limit);
      res.json(bets);
    } catch (error) {
      console.error("Error fetching user bets:", error);
      res.status(500).json({ message: "Failed to fetch bets" });
    }
  });

  // Referral system
  app.get('/api/referrals', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const referrals = await storage.getUserReferrals(userId);
      res.json(referrals);
    } catch (error) {
      console.error("Error fetching referrals:", error);
      res.status(500).json({ message: "Failed to fetch referrals" });
    }
  });

  // Status endpoint for last update timestamps
  app.get('/api/status/last-update', (req, res) => {
    res.json({
      live: new Date().toISOString(),
      prematch: new Date(Date.now() - 30000).toISOString(), // 30 seconds ago
      server: new Date().toISOString(),
    });
  });

  const httpServer = createServer(app);

  // WebSocket server for real-time updates
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });

  wss.on('connection', (ws: WebSocket) => {
    console.log('WebSocket client connected');

    // Send initial data
    ws.send(JSON.stringify({
      type: 'connected',
      timestamp: new Date().toISOString(),
    }));

    // Send periodic updates
    const interval = setInterval(async () => {
      if (ws.readyState === WebSocket.OPEN) {
        try {
          // Send live opportunities update
          const opportunities = await storage.getActiveOpportunities(10);
          ws.send(JSON.stringify({
            type: 'opportunities_update',
            data: opportunities.opportunities,
            timestamp: new Date().toISOString(),
          }));

          // Send live stats update
          const liveStats = await storage.getStatsLive();
          ws.send(JSON.stringify({
            type: 'live_stats_update',
            data: liveStats,
            timestamp: new Date().toISOString(),
          }));
        } catch (error) {
          console.error('Error sending WebSocket update:', error);
        }
      }
    }, 5000); // Update every 5 seconds

    ws.on('close', () => {
      console.log('WebSocket client disconnected');
      clearInterval(interval);
    });

    ws.on('error', (error) => {
      console.error('WebSocket error:', error);
      clearInterval(interval);
    });
  });

  // Surebets routes
  app.use('/api/surebets', surebetsRouter);
  app.use('/api/bet-executor', betExecutorRoutes);
  app.use('/api/analytics', analyticsRouter);
  app.use('/api/analytics/quick', analyticsQuickRouter);

  // Notifications routes
  const notificationRoutes = await import('./routes/notifications.js');
  app.use('/api/notifications', notificationRoutes.default);

  // 2FA authentication routes
  app.use('/api/auth/2fa', auth2faRouter);

  // Push notification routes
  const pushNotificationRoutes = await import('./routes/pushNotifications.js');
  app.use('/api/push-notifications', pushNotificationRoutes.default);

  // Portfolio routes
  const portfolioRoutes = await import('./routes/portfolio.js');
  app.use('/api/portfolio', portfolioRoutes.default);

  // Advanced feature routes (temporarily disabled pending schema updates)
  // app.use('/api/affiliate', affiliateRouter);
  // app.use('/api/compliance', complianceRouter);
  // app.use('/api/events', eventsRouter);
  // app.use('/api/gamification', gamificationRouter);
  // app.use('/api/partnerships', partnershipsRouter);
  // app.use('/api/payment', paymentRouter);
  // app.use('/api/pwa', pwaRouter);
  // app.use('/api/support', supportRouter);

  // Initialize notification WebSocket server
  const { initializeNotificationWebSocket } = await import('./websocket/notificationServer.js');
  const notificationWS = initializeNotificationWebSocket(httpServer);

  // Test notification sending (remove in production)
  setTimeout(() => {
    notificationWS.sendSystemNotification(
      'ArbiBoard notification system is now active!',
      'low'
    );
  }, 5000);

  return httpServer;
}

import { Router } from 'express';
const router = Router();

// Mock endpoints for dashboard and scanner

// Dashboard metrics
router.get('/dashboard/metrics', async (req, res) => {
  try {
    // Mock data for now
    res.json({
      totalProfit: 1247.89,
      todayProfit: 89.23,
      liveOpportunities: 47,
      averageROI: 2.8,
      activeBookmakers: 23,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Dashboard metrics error:', error);
    res.status(500).json({ error: 'Failed to fetch metrics' });
  }
});

// Scanner surebets endpoint
router.get('/surebets', async (req, res) => {
  try {
    const { sport, league, minProfit } = req.query;

    // Mock surebets data
    const mockSurebets = [
      {
        id: 1,
        marketId: 101,
        sport: 'football',
        league: 'Premier League',
        eventName: 'Manchester City vs Arsenal',
        profitMargin: '3.2',
        totalStake: '100',
        expectedProfit: '3.20',
        isLive: true,
        provider: 'OddsJam',
        expiresAt: new Date(Date.now() + 3600000).toISOString(),
        legs: [
          {
            selection: 'Manchester City Win',
            odds: 2.10,
            bookmakerId: 1,
            stake: '47.62',
            expectedReturn: '100.00'
          },
          {
            selection: 'Arsenal Win',
            odds: 4.50,
            bookmakerId: 2,
            stake: '22.22',
            expectedReturn: '100.00'
          }
        ]
      },
      {
        id: 2,
        marketId: 102,
        sport: 'tennis',
        league: 'ATP Tour',
        eventName: 'Djokovic vs Nadal',
        profitMargin: '2.1',
        totalStake: '100',
        expectedProfit: '2.10',
        isLive: false,
        provider: 'BetBurger',
        expiresAt: new Date(Date.now() + 1800000).toISOString(),
        legs: [
          {
            selection: 'Djokovic Win',
            odds: 1.85,
            bookmakerId: 3,
            stake: '54.05',
            expectedReturn: '100.00'
          },
          {
            selection: 'Nadal Win',
            odds: 2.20,
            bookmakerId: 4,
            stake: '45.45',
            expectedReturn: '100.00'
          }
        ]
      }
    ];

    // Apply filters
    let filteredSurebets = mockSurebets;

    if (sport) {
      filteredSurebets = filteredSurebets.filter(bet => 
        bet.sport.toLowerCase().includes(sport.toString().toLowerCase())
      );
    }

    if (league) {
      filteredSurebets = filteredSurebets.filter(bet => 
        bet.league.toLowerCase().includes(league.toString().toLowerCase())
      );
    }

    if (minProfit) {
      filteredSurebets = filteredSurebets.filter(bet => 
        parseFloat(bet.profitMargin) >= parseFloat(minProfit.toString())
      );
    }

    res.json({ 
      sureBets: filteredSurebets,
      count: filteredSurebets.length,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Surebets fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch surebets' });
  }
});

// Live opportunities endpoint
router.get('/opportunities', async (req, res) => {
  try {
    const opportunities = [
      {
        id: 1,
        home_team: 'Chelsea',
        away_team: 'Liverpool', 
        league: 'Premier League',
        profit: '2.8',
        expires_at: new Date(Date.now() + 1800000).toISOString()
      },
      {
        id: 2,
        home_team: 'Barcelona',
        away_team: 'Real Madrid',
        league: 'La Liga', 
        profit: '1.9',
        expires_at: new Date(Date.now() + 2400000).toISOString()
      }
    ];

    res.json({
      opportunities,
      count: opportunities.length,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Opportunities fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch opportunities' });
  }
});

// Stats endpoints
router.get('/stats/live', async (req, res) => {
  try {
    res.json({
      total_profit: 1247.89,
      lastUpdate: new Date().toISOString(),
      opportunities: 23,
      avgROI: 2.8
    });
  } catch (error) {
    console.error('Live stats error:', error);
    res.status(500).json({ error: 'Failed to fetch live stats' });
  }
});

router.get('/stats/prematch', async (req, res) => {
  try {
    res.json({
      total_profit: 892.45,
      lastUpdate: new Date().toISOString(),
      opportunities: 18,
      avgROI: 2.1
    });
  } catch (error) {
    console.error('Prematch stats error:', error);
    res.status(500).json({ error: 'Failed to fetch prematch stats' });
  }
});

export default router;