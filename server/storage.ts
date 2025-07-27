import {
  users,
  bookmakers,
  sports,
  events,
  odds,
  opportunities,
  bets,
  trueProbabilities,
  referrals,
  type User,
  type UpsertUser,
  type Bookmaker,
  type InsertBookmaker,
  type Sport,
  type InsertSport,
  type Event,
  type InsertEvent,
  type Odds,
  type InsertOdds,
  type Opportunity,
  type Bet,
  type InsertBet,
  type TrueProbability,
  type Referral,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, sql, ilike, count } from "drizzle-orm";

export interface IStorage {
  // User operations - supporting multiple auth providers
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: UpsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<UpsertUser>): Promise<User>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Bookmaker operations
  getBookmakers(limit?: number, offset?: number, search?: string, country?: string): Promise<{ bookmakers: Bookmaker[]; total: number }>;
  getBookmaker(id: string): Promise<Bookmaker | undefined>;
  createBookmaker(bookmaker: InsertBookmaker): Promise<Bookmaker>;
  updateBookmakerStatus(id: string, status: string, lastUpdate?: Date): Promise<void>;

  // Sports operations
  getSports(): Promise<Sport[]>;
  createSport(sport: InsertSport): Promise<Sport>;

  // Events operations
  getEvents(sportId?: string, isLive?: boolean): Promise<Event[]>;
  createEvent(event: InsertEvent): Promise<Event>;

  // Odds operations
  getOddsForEvent(eventId: string): Promise<Odds[]>;
  upsertOdds(odds: InsertOdds): Promise<Odds>;

  // Opportunities operations
  getActiveOpportunities(limit?: number, offset?: number, sport?: string, minProfit?: number): Promise<{ opportunities: any[]; total: number }>;
  getOpportunities(params: any): Promise<any[]>;
  getOpportunity(id: string): Promise<any>;
  createOpportunity(opportunity: any): Promise<Opportunity>;

  // Bets operations
  getUserBets(userId: string, limit?: number): Promise<Bet[]>;
  createBet(bet: InsertBet): Promise<Bet>;

  // ML Predictions operations
  getTrueProbabilities(eventIds: string[]): Promise<TrueProbability[]>;
  saveTrueProbability(prediction: any): Promise<TrueProbability>;

  // Referrals operations
  getUserReferrals(userId: string): Promise<Referral[]>;
  createReferral(referral: any): Promise<Referral>;

  // Analytics operations
  getStatsLive(): Promise<any>;
  getStatsPrematch(): Promise<any>;
  getDashboardMetrics(userId: string): Promise<any>;
}

export class DatabaseStorage implements IStorage {
  // User operations (mandatory for Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: any): Promise<User> {
    const [user] = await db
      .insert(users)
      .values({
        id: userData.id,
        email: userData.email || '',
        firstName: userData.firstName || '',
        lastName: userData.lastName || '',
        profileImageUrl: userData.profileImageUrl || '',
        provider: 'replit',
        providerId: userData.id,
      })
      .onConflictDoUpdate({
        target: users.id,
        set: {
          email: userData.email || '',
          firstName: userData.firstName || '',
          lastName: userData.lastName || '',
          profileImageUrl: userData.profileImageUrl || '',
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async createUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .returning();
    return user;
  }

  // Seed demo user if not exists
  async ensureDemoUser(): Promise<void> {
    const existingDemo = await this.getUserByEmail('demo@arbiboard.com');
    if (!existingDemo) {
      const bcrypt = require('bcrypt');
      const hashedPassword = await bcrypt.hash('demo123', 10);
      await this.createUser({
        email: 'demo@arbiboard.com',
        password: hashedPassword,
        firstName: 'Demo',
        lastName: 'User',
        provider: 'local',
      });
      console.log('Demo user created: demo@arbiboard.com / demo123');
    }
  }

  async updateUser(id: string, updates: Partial<UpsertUser>): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Bookmaker operations
  async getBookmakers(limit = 100, offset = 0, search?: string, country?: string): Promise<{ bookmakers: Bookmaker[]; total: number }> {
    let query = db.select().from(bookmakers);
    let countQuery = db.select({ count: count() }).from(bookmakers);

    const conditions = [];
    if (search) {
      conditions.push(ilike(bookmakers.name, `%${search}%`));
    }
    if (country) {
      conditions.push(eq(bookmakers.country, country));
    }

    if (conditions.length > 0) {
      const whereCondition = and(...conditions);
      query = query.where(whereCondition);
      countQuery = countQuery.where(whereCondition);
    }

    const bookmakerResults = await query.limit(limit).offset(offset).orderBy(bookmakers.name);
    const totalResults = await countQuery;

    return {
      bookmakers: bookmakerResults,
      total: totalResults[0]?.count || 0,
    };
  }

  async getBookmaker(id: string): Promise<Bookmaker | undefined> {
    const [bookmaker] = await db.select().from(bookmakers).where(eq(bookmakers.id, id));
    return bookmaker;
  }

  async createBookmaker(bookmaker: InsertBookmaker): Promise<Bookmaker> {
    const [created] = await db.insert(bookmakers).values(bookmaker).returning();
    return created;
  }

  async updateBookmakerStatus(id: string, status: string, lastUpdate = new Date()): Promise<void> {
    await db
      .update(bookmakers)
      .set({ apiStatus: status, lastUpdate })
      .where(eq(bookmakers.id, id));
  }

  // Sports operations
  async getSports(): Promise<Sport[]> {
    return await db.select().from(sports).where(eq(sports.isActive, true)).orderBy(sports.name);
  }

  async createSport(sport: InsertSport): Promise<Sport> {
    const [created] = await db.insert(sports).values(sport).returning();
    return created;
  }

  // Events operations
  async getEvents(sportId?: string, isLive?: boolean): Promise<Event[]> {
    let query = db.select().from(events);
    
    const conditions = [];
    if (sportId) {
      conditions.push(eq(events.sportId, sportId));
    }
    if (isLive !== undefined) {
      conditions.push(eq(events.isLive, isLive));
    }

    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }

    return await query.orderBy(events.startTime);
  }

  async createEvent(event: InsertEvent): Promise<Event> {
    const [created] = await db.insert(events).values(event).returning();
    return created;
  }

  // Odds operations
  async getOddsForEvent(eventId: string): Promise<Odds[]> {
    return await db
      .select()
      .from(odds)
      .where(and(eq(odds.eventId, eventId), eq(odds.isActive, true)))
      .orderBy(odds.market, odds.selection);
  }

  async upsertOdds(oddsData: InsertOdds): Promise<Odds> {
    const [odds_] = await db
      .insert(odds)
      .values({ ...oddsData, updatedAt: new Date() })
      .onConflictDoUpdate({
        target: [odds.eventId, odds.bookmakerId, odds.market, odds.selection],
        set: {
          odds: oddsData.odds,
          updatedAt: new Date(),
        },
      })
      .returning();
    return odds_;
  }

  // Opportunities operations
  async getActiveOpportunities(limit = 50, offset = 0, sport?: string, minProfit?: number): Promise<{ opportunities: any[]; total: number }> {
    const query = sql`
      SELECT 
        o.*,
        e.home_team,
        e.away_team,
        e.league,
        e.start_time,
        e.is_live,
        s.name as sport_name,
        s.icon as sport_icon
      FROM opportunities o
      JOIN events e ON o.event_id = e.id
      JOIN sports s ON e.sport_id = s.id
      WHERE o.is_active = true
        AND o.expires_at > NOW()
        ${sport ? sql`AND s.name = ${sport}` : sql``}
        ${minProfit ? sql`AND o.profit >= ${minProfit}` : sql``}
      ORDER BY o.profit DESC, o.created_at DESC
      LIMIT ${limit} OFFSET ${offset}
    `;

    const countQuery = sql`
      SELECT COUNT(*) as total
      FROM opportunities o
      JOIN events e ON o.event_id = e.id
      JOIN sports s ON e.sport_id = s.id
      WHERE o.is_active = true
        AND o.expires_at > NOW()
        ${sport ? sql`AND s.name = ${sport}` : sql``}
        ${minProfit ? sql`AND o.profit >= ${minProfit}` : sql``}
    `;

    const [opportunityResults, totalResults] = await Promise.all([
      db.execute(query),
      db.execute(countQuery),
    ]);

    return {
      opportunities: opportunityResults.rows as any[],
      total: (totalResults.rows[0] as any).total,
    };
  }

  async getOpportunities(params: any): Promise<any[]> {
    let query = db.select().from(opportunities);
    const conditions = [];
    
    if (params.sport) {
      conditions.push(sql`EXISTS (
        SELECT 1 FROM events e 
        JOIN sports s ON e.sport_id = s.id 
        WHERE e.id = opportunities.event_id AND s.name = ${params.sport}
      )`);
    }
    
    if (params.country) {
      conditions.push(sql`country = ${params.country}`);
    }
    
    if (params.minROI) {
      conditions.push(sql`roi >= ${params.minROI}`);
    }
    
    if (params.maxROI) {
      conditions.push(sql`roi <= ${params.maxROI}`);
    }
    
    if (params.isLive !== undefined) {
      conditions.push(sql`EXISTS (
        SELECT 1 FROM events e 
        WHERE e.id = opportunities.event_id AND e.is_live = ${params.isLive}
      )`);
    }
    
    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }
    
    if (params.limit) {
      query = query.limit(params.limit);
    }
    
    if (params.offset) {
      query = query.offset(params.offset);
    }
    
    const results = await query.orderBy(desc(opportunities.createdAt));
    return results as any[];
  }

  async getOpportunity(id: string): Promise<any> {
    const [opportunity] = await db.select().from(opportunities).where(eq(opportunities.id, id));
    return opportunity || {};
  }

  async createOpportunity(opportunity: any): Promise<Opportunity> {
    const [created] = await db.insert(opportunities).values(opportunity).returning();
    return created;
  }

  // Bets operations
  async getUserBets(userId: string, limit = 50): Promise<Bet[]> {
    return await db
      .select()
      .from(bets)
      .where(eq(bets.userId, userId))
      .orderBy(desc(bets.placedAt))
      .limit(limit);
  }

  async createBet(bet: InsertBet): Promise<Bet> {
    const [created] = await db.insert(bets).values(bet).returning();
    return created;
  }

  // ML Predictions operations
  async getTrueProbabilities(eventIds: string[]): Promise<TrueProbability[]> {
    return await db
      .select()
      .from(trueProbabilities)
      .where(sql`event_id = ANY(${eventIds})`);
  }

  async saveTrueProbability(prediction: any): Promise<TrueProbability> {
    const [created] = await db.insert(trueProbabilities).values(prediction).returning();
    return created;
  }

  // Referrals operations
  async getUserReferrals(userId: string): Promise<Referral[]> {
    return await db
      .select()
      .from(referrals)
      .where(eq(referrals.referrerId, userId))
      .orderBy(desc(referrals.createdAt));
  }

  async createReferral(referral: any): Promise<Referral> {
    const [created] = await db.insert(referrals).values(referral).returning();
    return created;
  }

  // Analytics operations
  async getStatsLive(): Promise<any> {
    const query = sql`
      SELECT 
        COUNT(*) as total_opportunities,
        AVG(profit) as avg_profit,
        SUM(CASE WHEN b.status = 'won' THEN b.potential_return - b.stake ELSE 0 END) as total_profit
      FROM opportunities o
      LEFT JOIN bets b ON o.id = b.opportunity_id
      JOIN events e ON o.event_id = e.id
      WHERE e.is_live = true
        AND o.created_at >= NOW() - INTERVAL '24 hours'
    `;

    const result = await db.execute(query);
    return result.rows[0];
  }

  async getStatsPrematch(): Promise<any> {
    const query = sql`
      SELECT 
        COUNT(*) as total_opportunities,
        AVG(profit) as avg_profit,
        SUM(CASE WHEN b.status = 'won' THEN b.potential_return - b.stake ELSE 0 END) as total_profit
      FROM opportunities o
      LEFT JOIN bets b ON o.id = b.opportunity_id
      JOIN events e ON o.event_id = e.id
      WHERE e.is_live = false
        AND o.created_at >= NOW() - INTERVAL '24 hours'
    `;

    const result = await db.execute(query);
    return result.rows[0];
  }

  async getDashboardMetrics(userId: string): Promise<any> {
    const todayProfitQuery = sql`
      SELECT COALESCE(SUM(potential_return - stake), 0) as today_profit
      FROM bets 
      WHERE user_id = ${userId} 
        AND status = 'won' 
        AND placed_at >= CURRENT_DATE
    `;

    const liveOpportunitiesQuery = sql`
      SELECT COUNT(*) as live_opportunities
      FROM opportunities o
      JOIN events e ON o.event_id = e.id
      WHERE o.is_active = true 
        AND o.expires_at > NOW()
    `;

    const monthlyROIQuery = sql`
      SELECT 
        CASE 
          WHEN SUM(stake) > 0 
          THEN (SUM(CASE WHEN status = 'won' THEN potential_return ELSE 0 END) - SUM(stake)) / SUM(stake) * 100
          ELSE 0 
        END as monthly_roi
      FROM bets 
      WHERE user_id = ${userId} 
        AND placed_at >= DATE_TRUNC('month', CURRENT_DATE)
    `;

    const activeBookmakersQuery = sql`
      SELECT COUNT(*) as active_bookmakers
      FROM bookmakers 
      WHERE api_status = 'online'
    `;

    const [todayProfit, liveOpportunities, monthlyROI, activeBookmakers] = await Promise.all([
      db.execute(todayProfitQuery),
      db.execute(liveOpportunitiesQuery),
      db.execute(monthlyROIQuery),
      db.execute(activeBookmakersQuery),
    ]);

    return {
      todayProfit: (todayProfit.rows[0] as any).today_profit,
      liveOpportunities: (liveOpportunities.rows[0] as any).live_opportunities,
      monthlyROI: (monthlyROI.rows[0] as any).monthly_roi,
      activeBookmakers: (activeBookmakers.rows[0] as any).active_bookmakers,
    };
  }

  // Stripe-related methods
  async updateUserStripeInfo(userId: string, stripeInfo: { stripeCustomerId: string; stripeSubscriptionId: string | null }): Promise<typeof users.$inferSelect> {
    const [user] = await db.update(users)
      .set({
        stripeCustomerId: stripeInfo.stripeCustomerId,
        stripeSubscriptionId: stripeInfo.stripeSubscriptionId,
      })
      .where(eq(users.id, userId))
      .returning();
    
    if (!user) {
      throw new Error('User not found');
    }
    
    return user;
  }
}

export const storage = new DatabaseStorage();
