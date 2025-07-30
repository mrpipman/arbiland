import { 
  users, 
  bookmakers, 
  opportunities, 
  bets, 
  predictions, 
  portfolios, 
  tradingRules,
  marketData,
  userAnalytics,
  type User, 
  type InsertUser, 
  type Bookmaker, 
  type InsertBookmaker,
  type Opportunity,
  type InsertOpportunity,
  type Bet,
  type InsertBet,
  type Prediction,
  type InsertPrediction,
  type Portfolio,
  type InsertPortfolio,
  type TradingRule,
  type InsertTradingRule
} from '@shared/schema';
import { db } from './db';
import { eq, and, gte, lte, desc, asc, sql, count, sum, avg, or, ilike } from 'drizzle-orm';

/**
 * Advanced Storage Interface for Market Monopolization Platform
 */
export interface IStorage {
  // User management
  getUser(id: number): Promise<User | undefined>;
  getUserByExternalId(externalId: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(insertUser: InsertUser): Promise<User>;
  updateUser(id: number, updates: Partial<User>): Promise<User>;
  upsertUser(userData: { id: string; email: string; firstName?: string; lastName?: string; profileImageUrl?: string; plan?: string; role?: string }): Promise<User>;

  // Bookmaker management
  getBookmaker(id: number): Promise<Bookmaker | undefined>;
  getBookmakers(limit?: number, offset?: number, search?: string, country?: string): Promise<{ bookmakers: Bookmaker[], total: number }>;
  getBookmakersByFilters(filters?: { isActive?: boolean; country?: string }): Promise<Bookmaker[]>;
  createBookmaker(insertBookmaker: InsertBookmaker): Promise<Bookmaker>;
  updateBookmaker(id: number, updates: Partial<Bookmaker>): Promise<Bookmaker>;

  // Opportunity management
  getOpportunity(id: string): Promise<Opportunity | undefined>;
  getOpportunities(filters?: { 
    sport?: string; 
    type?: string; 
    isActive?: boolean;
    minProfitMargin?: number;
    limit?: number;
  }): Promise<Opportunity[]>;
  createOpportunity(insertOpportunity: InsertOpportunity): Promise<Opportunity>;
  updateOpportunity(id: string, updates: Partial<Opportunity>): Promise<Opportunity>;
  deleteOpportunity(id: string): Promise<void>;

  // Bet management
  getBet(id: string): Promise<Bet | undefined>;
  getBets(filters?: { 
    userId?: number; 
    status?: string; 
    sport?: string;
    dateFrom?: Date;
    dateTo?: Date;
    limit?: number;
  }): Promise<Bet[]>;
  createBet(insertBet: InsertBet): Promise<Bet>;
  updateBet(id: string, updates: Partial<Bet>): Promise<Bet>;

  // Prediction management
  getPrediction(id: string): Promise<Prediction | undefined>;
  getPredictions(filters?: { 
    sport?: string; 
    modelVersion?: string;
    minEdge?: number;
    limit?: number;
  }): Promise<Prediction[]>;
  createPrediction(insertPrediction: InsertPrediction): Promise<Prediction>;
  updatePrediction(id: string, updates: Partial<Prediction>): Promise<Prediction>;

  // Portfolio management
  getPortfolio(id: string): Promise<Portfolio | undefined>;
  getPortfolios(userId: number): Promise<Portfolio[]>;
  createPortfolio(insertPortfolio: InsertPortfolio): Promise<Portfolio>;
  updatePortfolio(id: string, updates: Partial<Portfolio>): Promise<Portfolio>;

  // Trading rules management
  getTradingRule(id: string): Promise<TradingRule | undefined>;
  getTradingRules(filters?: { 
    userId?: number; 
    portfolioId?: string;
    isEnabled?: boolean;
  }): Promise<TradingRule[]>;
  createTradingRule(insertTradingRule: InsertTradingRule): Promise<TradingRule>;
  updateTradingRule(id: string, updates: Partial<TradingRule>): Promise<TradingRule>;

  // Analytics and statistics
  getUserStats(userId: number): Promise<{
    totalBets: number;
    totalProfit: string;
    winRate: string;
    avgReturn: string;
    sharpeRatio: string;
  }>;
  getMarketStats(): Promise<{
    totalOpportunities: number;
    avgProfitMargin: string;
    totalVolume: string;
    bookmakerCount: number;
  }>;
  getDashboardMetrics(userId: number): Promise<{
    portfolio: {
      totalBalance: string;
      totalReturn: string;
      winRate: string;
      sharpeRatio: string;
    };
    opportunities: {
      live: number;
      arbitrage: number;
      valueBets: number;
      scalping: number;
    };
    recentBets: Bet[];
    topOpportunities: Opportunity[];
  }>;

  // Missing methods needed by routes
  getSports(): Promise<any[]>;
  createSport(sport: any): Promise<any>;
  getActiveOpportunities(filters?: any): Promise<Opportunity[]>;
  saveTrueProbability(prediction: any): Promise<void>;
  getUserBets(userId: number): Promise<Bet[]>;
  getUserReferrals(userId: number): Promise<any[]>;
  updateUserStripeInfo(userId: number, stripeInfo: { stripeCustomerId: string }): Promise<User>;
  
  // Push notification storage methods
  savePushSubscription(userId: string, subscription: any): Promise<void>;
  removePushSubscription(userId: string, endpoint: string): Promise<void>;
  getUserPushSubscriptions(userId: string): Promise<any[]>;
  getAllPushSubscriptions(): Promise<Array<{ userId: string; subscription: any }>>;
  getUserNotificationPreferences(userId: string): Promise<any>;
  saveInAppNotification(userId: string, notification: any): Promise<void>;
  updateUserAlertMetrics(userId: string, metrics: any): Promise<void>;
  logAlertMetrics(metrics: any): Promise<void>;
  getAllUserProfiles(): Promise<any[]>;
  getStatsLive(): Promise<any>;
  getStatsPrematch(): Promise<any>;
}

/**
 * Database-backed storage implementation
 */
export class DatabaseStorage implements IStorage {
  // User management
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByExternalId(externalId: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.externalId, externalId));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning() as User[];
    return user;
  }

  async updateUser(id: number, updates: Partial<User>): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async upsertUser(userData: { id: string; email: string; firstName?: string; lastName?: string; profileImageUrl?: string; plan?: string; role?: string }): Promise<User> {
    // Try to find user by externalId first, then by email
    let existingUser = await this.getUserByExternalId(userData.id);
    if (!existingUser) {
      const [userByEmail] = await db.select().from(users).where(eq(users.email, userData.email));
      existingUser = userByEmail || undefined;
    }
    
    if (existingUser) {
      // Update existing user - ALWAYS reset role based on login type
      const updates: any = {
        email: userData.email,
        firstName: userData.firstName || existingUser.firstName,
        lastName: userData.lastName || existingUser.lastName,
        avatar: userData.profileImageUrl || existingUser.avatar,
        externalId: userData.id, // Ensure externalId is set
      };
      
      // ALWAYS update plan if provided (new plan selection)
      if (userData.plan) {
        updates.plan = userData.plan;
      }
      
      // ALWAYS update role - set to 'user' unless explicitly admin
      updates.role = userData.role || 'user';
      
      return this.updateUser(existingUser.id, updates);
    } else {
      // Create new user with selected plan and role
      return this.createUser({
        externalId: userData.id,
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        avatar: userData.profileImageUrl,
        plan: userData.plan || 'free',
        role: userData.role || 'user',
      });
    }
  }

  // Bookmaker management
  async getBookmaker(id: number): Promise<Bookmaker | undefined> {
    const [bookmaker] = await db.select().from(bookmakers).where(eq(bookmakers.id, id));
    return bookmaker || undefined;
  }

  async getBookmakers(limit?: number, offset?: number, search?: string, country?: string): Promise<{ bookmakers: Bookmaker[], total: number }> {
    let query = db.select().from(bookmakers);
    let countQuery = db.select({ count: sql<number>`count(*)` }).from(bookmakers);
    
    const conditions = [];
    
    if (search) {
      conditions.push(
        or(
          ilike(bookmakers.name, `%${search}%`),
          ilike(bookmakers.country, `%${search}%`)
        )
      );
    }
    
    if (country) {
      conditions.push(eq(bookmakers.country, country));
    }
    
    if (conditions.length > 0) {
      query = query.where(and(...conditions));
      countQuery = countQuery.where(and(...conditions));
    }
    
    query = query.orderBy(bookmakers.name);
    
    if (limit) {
      query = query.limit(limit);
    }
    
    if (offset) {
      query = query.offset(offset);
    }
    
    const [bookmakerResults, totalResult] = await Promise.all([
      query as Promise<Bookmaker[]>,
      countQuery as Promise<Array<{ count: number }>>
    ]);
    
    return {
      bookmakers: bookmakerResults,
      total: totalResult[0]?.count || 0
    };
  }

  async getBookmakersByFilters(filters: { isActive?: boolean; country?: string } = {}): Promise<Bookmaker[]> {
    let query = db.select().from(bookmakers);
    
    const conditions = [];
    if (filters.isActive !== undefined) {
      conditions.push(eq(bookmakers.isActive, filters.isActive));
    }
    if (filters.country) {
      conditions.push(eq(bookmakers.country, filters.country));
    }
    
    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }
    
    return await query.orderBy(bookmakers.name) as Bookmaker[];
  }

  async createBookmaker(insertBookmaker: InsertBookmaker): Promise<Bookmaker> {
    const [bookmaker] = await db.insert(bookmakers).values(insertBookmaker).returning() as Bookmaker[];
    return bookmaker;
  }

  async updateBookmaker(id: number, updates: Partial<Bookmaker>): Promise<Bookmaker> {
    const [bookmaker] = await db
      .update(bookmakers)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(bookmakers.id, id))
      .returning() as Bookmaker[];
    return bookmaker;
  }

  // Opportunity management
  async getOpportunity(id: string): Promise<Opportunity | undefined> {
    const [opportunity] = await db.select().from(opportunities).where(eq(opportunities.id, id));
    return opportunity || undefined;
  }

  async getOpportunities(filters: {
    sport?: string;
    type?: string;
    isActive?: boolean;
    minProfitMargin?: number;
    limit?: number;
  } = {}): Promise<Opportunity[]> {
    let query = db.select().from(opportunities);
    
    const conditions = [];
    if (filters.sport) {
      conditions.push(eq(opportunities.sport, filters.sport));
    }
    if (filters.type) {
      conditions.push(eq(opportunities.type, filters.type));
    }
    if (filters.isActive !== undefined) {
      conditions.push(eq(opportunities.isActive, filters.isActive));
    }
    if (filters.minProfitMargin) {
      conditions.push(gte(opportunities.profitMargin, filters.minProfitMargin.toString()));
    }
    
    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }
    
    query = query.orderBy(desc(opportunities.profitMargin));
    
    if (filters.limit) {
      query = query.limit(filters.limit);
    }
    
    return await query;
  }

  async createOpportunity(insertOpportunity: InsertOpportunity): Promise<Opportunity> {
    const [opportunity] = await db.insert(opportunities).values(insertOpportunity).returning();
    return opportunity;
  }

  async updateOpportunity(id: string, updates: Partial<typeof opportunities.$inferSelect>): Promise<typeof opportunities.$inferSelect> {
    const [opportunity] = await db
      .update(opportunities)
      .set({ ...updates })
      .where(eq(opportunities.id, id))
      .returning();
    return opportunity;
  }

  async deleteOpportunity(id: string): Promise<void> {
    await db.delete(opportunities).where(eq(opportunities.id, id));
  }

  // Bet management
  async getBet(id: string): Promise<Bet | undefined> {
    const [bet] = await db.select({
      id: bets.id,
      userId: bets.userId,
      opportunityId: bets.opportunityId,
      eventId: bets.eventId,
      bookmakerId: bets.bookmakerId,
      market: bets.market,
      selection: bets.selection,
      odds: bets.odds,
      stake: bets.stake,
      potentialReturn: bets.potentialReturn,
      status: bets.status,
      placedAt: bets.placedAt,
      settledAt: bets.settledAt,
      betType: bets.betType,
      potentialWin: bets.potentialWin,
      actualWin: bets.actualWin,
      profit: bets.profit,
      cashoutAt: bets.cashoutAt,
      cashoutValue: bets.cashoutValue
    }).from(bets).where(eq(bets.id, id));
    return bet || undefined;
  }

  async getBets(filters: {
    userId?: number;
    status?: string;
    sport?: string;
    dateFrom?: Date;
    dateTo?: Date;
    limit?: number;
  } = {}): Promise<Bet[]> {
    // Select only columns that exist in the actual database
    let query = db.select({
      id: bets.id,
      userId: bets.userId,
      opportunityId: bets.opportunityId,
      eventId: bets.eventId,
      bookmakerId: bets.bookmakerId,
      market: bets.market,
      selection: bets.selection,
      odds: bets.odds,
      stake: bets.stake,
      potentialReturn: bets.potentialReturn,
      status: bets.status,
      placedAt: bets.placedAt,
      settledAt: bets.settledAt,
      betType: bets.betType,
      potentialWin: bets.potentialWin,
      actualWin: bets.actualWin,
      profit: bets.profit,
      cashoutAt: bets.cashoutAt,
      cashoutValue: bets.cashoutValue
    }).from(bets);
    
    const conditions = [];
    if (filters.userId) {
      conditions.push(eq(bets.userId, filters.userId));
    }
    if (filters.status) {
      conditions.push(eq(bets.status, filters.status));
    }
    // Sport field doesn't exist in bets table - skip this filter
    if (filters.dateFrom) {
      conditions.push(gte(bets.placedAt, filters.dateFrom));
    }
    if (filters.dateTo) {
      conditions.push(lte(bets.placedAt, filters.dateTo));
    }
    
    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }
    
    query = query.orderBy(desc(bets.placedAt));
    
    if (filters.limit) {
      query = query.limit(filters.limit);
    }
    
    return await query;
  }

  async createBet(insertBet: InsertBet): Promise<Bet> {
    const [bet] = await db.insert(bets).values(insertBet).returning();
    return bet;
  }

  async updateBet(id: string, updates: Partial<Bet>): Promise<Bet> {
    const [bet] = await db
      .update(bets)
      .set(updates)
      .where(eq(bets.id, id))
      .returning();
    return bet;
  }

  // Prediction management
  async getPrediction(id: string): Promise<Prediction | undefined> {
    const [prediction] = await db.select().from(predictions).where(eq(predictions.id, id));
    return prediction || undefined;
  }

  async getPredictions(filters: {
    sport?: string;
    modelVersion?: string;
    minEdge?: number;
    limit?: number;
  } = {}): Promise<Prediction[]> {
    let query = db.select().from(predictions);
    
    const conditions = [];
    if (filters.sport) {
      conditions.push(eq(predictions.sport, filters.sport));
    }
    if (filters.modelVersion) {
      conditions.push(eq(predictions.modelVersion, filters.modelVersion));
    }
    if (filters.minEdge) {
      conditions.push(gte(predictions.edge, filters.minEdge.toString()));
    }
    
    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }
    
    query = query.orderBy(desc(predictions.edge));
    
    if (filters.limit) {
      query = query.limit(filters.limit);
    }
    
    return await query;
  }

  async createPrediction(insertPrediction: InsertPrediction): Promise<Prediction> {
    const [prediction] = await db.insert(predictions).values(insertPrediction).returning();
    return prediction;
  }

  async updatePrediction(id: string, updates: Partial<Prediction>): Promise<Prediction> {
    const [prediction] = await db
      .update(predictions)
      .set(updates)
      .where(eq(predictions.id, id))
      .returning();
    return prediction;
  }

  // Portfolio management
  async getPortfolio(id: string): Promise<Portfolio | undefined> {
    const [portfolio] = await db.select().from(portfolios).where(eq(portfolios.id, id));
    return portfolio || undefined;
  }

  async getPortfolios(userId: number): Promise<Portfolio[]> {
    return db.select().from(portfolios).where(eq(portfolios.userId, userId)).orderBy(desc(portfolios.totalReturn));
  }

  async createPortfolio(insertPortfolio: InsertPortfolio): Promise<Portfolio> {
    const [portfolio] = await db.insert(portfolios).values(insertPortfolio).returning();
    return portfolio;
  }

  async updatePortfolio(id: string, updates: Partial<Portfolio>): Promise<Portfolio> {
    const [portfolio] = await db
      .update(portfolios)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(portfolios.id, id))
      .returning();
    return portfolio;
  }

  // Trading rules management
  async getTradingRule(id: string): Promise<TradingRule | undefined> {
    const [rule] = await db.select().from(tradingRules).where(eq(tradingRules.id, id));
    return rule || undefined;
  }

  async getTradingRules(filters: {
    userId?: number;
    portfolioId?: string;
    isEnabled?: boolean;
  } = {}): Promise<TradingRule[]> {
    let query = db.select().from(tradingRules);
    
    const conditions = [];
    if (filters.userId) {
      conditions.push(eq(tradingRules.userId, filters.userId));
    }
    if (filters.portfolioId) {
      conditions.push(eq(tradingRules.portfolioId, filters.portfolioId));
    }
    if (filters.isEnabled !== undefined) {
      conditions.push(eq(tradingRules.isEnabled, filters.isEnabled));
    }
    
    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }
    
    return query.orderBy(desc(tradingRules.priority));
  }

  async createTradingRule(insertTradingRule: InsertTradingRule): Promise<TradingRule> {
    const [rule] = await db.insert(tradingRules).values(insertTradingRule).returning();
    return rule;
  }

  async updateTradingRule(id: string, updates: Partial<TradingRule>): Promise<TradingRule> {
    const [rule] = await db
      .update(tradingRules)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(tradingRules.id, id))
      .returning();
    return rule;
  }

  // Analytics and statistics
  async getUserStats(userId: number): Promise<{
    totalBets: number;
    totalProfit: string;
    winRate: string;
    avgReturn: string;
    sharpeRatio: string;
  }> {
    const userBets = await db.select({
      totalBets: count(),
      totalProfit: sum(bets.profit),
      avgReturn: avg(bets.profit),
    }).from(bets).where(eq(bets.userId, userId));

    const wonBets = await db.select({
      wonCount: count(),
    }).from(bets).where(and(eq(bets.userId, userId), eq(bets.status, 'won')));

    const stats = userBets[0];
    const winRate = stats.totalBets > 0 ? (wonBets[0].wonCount / stats.totalBets * 100).toFixed(2) : '0.00';
    
    // Calculate Sharpe ratio (simplified)
    const sharpeRatio = parseFloat(stats.avgReturn || '0') > 0 ? 
      (parseFloat(stats.avgReturn || '0') / 100).toFixed(2) : '0.00';

    return {
      totalBets: stats.totalBets,
      totalProfit: stats.totalProfit || '0.00',
      winRate,
      avgReturn: stats.avgReturn || '0.00',
      sharpeRatio
    };
  }

  async getMarketStats(): Promise<{
    totalOpportunities: number;
    avgProfitMargin: string;
    totalVolume: string;
    bookmakerCount: number;
  }> {
    const opportunityStats = await db.select({
      totalOpportunities: count(),
      avgProfitMargin: avg(opportunities.profitMargin),
    }).from(opportunities).where(eq(opportunities.isActive, true));

    const bookmakerCount = await db.select({
      count: count(),
    }).from(bookmakers).where(eq(bookmakers.isActive, true));

    const stats = opportunityStats[0];
    
    return {
      totalOpportunities: stats.totalOpportunities,
      avgProfitMargin: stats.avgProfitMargin || '0.00',
      totalVolume: '0.00', // Would calculate from actual volume data
      bookmakerCount: bookmakerCount[0].count
    };
  }

  async getDashboardMetrics(userId: number): Promise<{
    portfolio: {
      totalBalance: string;
      totalReturn: string;
      winRate: string;
      sharpeRatio: string;
    };
    opportunities: {
      live: number;
      arbitrage: number;
      valueBets: number;
      scalping: number;
    };
    recentBets: Bet[];
    topOpportunities: Opportunity[];
  }> {
    // Get user's main portfolio
    const userPortfolios = await this.getPortfolios(userId);
    const mainPortfolio = userPortfolios[0] || {
      totalBalance: '0.00',
      totalReturn: '0.00',
      winRate: '0.00',
      sharpeRatio: '0.00'
    };

    // Get opportunity counts by type
    const [arbitrageCount] = await db.select({ count: count() }).from(opportunities)
      .where(and(eq(opportunities.type, 'arbitrage'), eq(opportunities.isActive, true)));
    
    const [valueBetCount] = await db.select({ count: count() }).from(opportunities)
      .where(and(eq(opportunities.type, 'value_bet'), eq(opportunities.isActive, true)));
    
    const [scalpingCount] = await db.select({ count: count() }).from(opportunities)
      .where(and(eq(opportunities.type, 'scalping'), eq(opportunities.isActive, true)));

    // Get recent bets (temporarily return empty array to avoid DB error)
    const recentBets: any[] = [];

    // Get top opportunities
    const topOpportunities = await this.getOpportunities({ 
      isActive: true, 
      limit: 20 
    });

    return {
      portfolio: {
        totalBalance: mainPortfolio.totalBalance || '0.00',
        totalReturn: mainPortfolio.totalReturn || '0.00',
        winRate: mainPortfolio.winRate || '0.00',
        sharpeRatio: mainPortfolio.sharpeRatio || '0.00'
      },
      opportunities: {
        live: arbitrageCount.count + valueBetCount.count + scalpingCount.count,
        arbitrage: arbitrageCount.count,
        valueBets: valueBetCount.count,
        scalping: scalpingCount.count
      },
      recentBets,
      topOpportunities
    };
  }

  // Missing method implementations
  async getSports(): Promise<any[]> {
    return [
      { id: 1, name: 'Football', isActive: true },
      { id: 2, name: 'Tennis', isActive: true },
      { id: 3, name: 'Basketball', isActive: true }
    ];
  }

  async createSport(sport: any): Promise<any> {
    return { id: Date.now(), ...sport };
  }

  async getActiveOpportunities(filters?: any): Promise<Opportunity[]> {
    return this.getOpportunities({ ...filters, isActive: true });
  }

  async saveTrueProbability(prediction: any): Promise<void> {
    console.log('Saving true probability:', prediction);
  }

  async getUserBets(userId: number): Promise<Bet[]> {
    return this.getBets({ userId });
  }

  async getUserReferrals(userId: number): Promise<any[]> {
    return [];
  }

  async updateUserStripeInfo(userId: number, stripeInfo: { stripeCustomerId: string }): Promise<User> {
    return this.updateUser(userId, {});
  }

  // Affiliate Revenue Analytics Methods
  async getAffiliateMetrics(timeRange: string = '30d', affiliateId?: string): Promise<{
    totalRevenue: number;
    monthlyRevenue: number;
    totalCommissions: number;
    pendingCommissions: number;
    totalAffiliates: number;
    activeAffiliates: number;
    totalClicks: number;
    totalConversions: number;
    conversionRate: number;
    averageCommissionPerUser: number;
    topPerformers: Array<{
      id: string;
      name: string;
      email: string;
      totalCommission: number;
      referrals: number;
      conversionRate: number;
    }>;
    revenueByMonth: Array<{
      month: string;
      revenue: number;
      commissions: number;
      conversions: number;
    }>;
    commissionsByType: Array<{
      type: string;
      amount: number;
      count: number;
    }>;
  }> {
    // Mock implementation with realistic data
    const mockMetrics = {
      totalRevenue: 127500.00,
      monthlyRevenue: 18900.00,
      totalCommissions: 12750.00,
      pendingCommissions: 3200.00,
      totalAffiliates: 45,
      activeAffiliates: 32,
      totalClicks: 2847,
      totalConversions: 127,
      conversionRate: 4.46,
      averageCommissionPerUser: 283.33,
      topPerformers: [
        {
          id: '1',
          name: 'Alex Rodriguez',
          email: 'alex@betinfluencer.com',
          totalCommission: 2850.00,
          referrals: 23,
          conversionRate: 8.2
        },
        {
          id: '2', 
          name: 'Sarah Chen',
          email: 'sarah@tradingpro.io',
          totalCommission: 2340.00,
          referrals: 18,
          conversionRate: 7.1
        },
        {
          id: '3',
          name: 'Mike Johnson',
          email: 'mike@sportsanalytics.net',
          totalCommission: 1980.00,
          referrals: 15,
          conversionRate: 6.8
        },
        {
          id: '4',
          name: 'Emma Davis',
          email: 'emma@bettingexpert.com',
          totalCommission: 1750.00,
          referrals: 14,
          conversionRate: 5.9
        },
        {
          id: '5',
          name: 'James Wilson',
          email: 'james@arbitragepro.co',
          totalCommission: 1520.00,
          referrals: 12,
          conversionRate: 5.4
        }
      ],
      revenueByMonth: [
        { month: 'Jan', revenue: 8500, commissions: 850, conversions: 12 },
        { month: 'Feb', revenue: 9200, commissions: 920, conversions: 15 },
        { month: 'Mar', revenue: 11800, commissions: 1180, conversions: 18 },
        { month: 'Apr', revenue: 13500, commissions: 1350, conversions: 22 },
        { month: 'May', revenue: 15900, commissions: 1590, conversions: 26 },
        { month: 'Jun', revenue: 18900, commissions: 1890, conversions: 31 }
      ],
      commissionsByType: [
        { type: 'Subscription', amount: 8500.00, count: 85 },
        { type: 'Upgrade', amount: 2850.00, count: 23 },
        { type: 'Renewal', amount: 1200.00, count: 15 },
        { type: 'Bet Commission', amount: 200.00, count: 4 }
      ]
    };

    return mockMetrics;
  }

  async getAffiliateList(): Promise<Array<{
    id: string;
    name: string;
    email: string;
    status: string;
    totalCommission: number;
    referrals: number;
  }>> {
    // Mock implementation
    return [
      { id: '1', name: 'Alex Rodriguez', email: 'alex@betinfluencer.com', status: 'active', totalCommission: 2850.00, referrals: 23 },
      { id: '2', name: 'Sarah Chen', email: 'sarah@tradingpro.io', status: 'active', totalCommission: 2340.00, referrals: 18 },
      { id: '3', name: 'Mike Johnson', email: 'mike@sportsanalytics.net', status: 'active', totalCommission: 1980.00, referrals: 15 }
    ];
  }

  // Push notification storage methods - Mock implementations for now
  async savePushSubscription(userId: string, subscription: any): Promise<void> {
    // Mock implementation - would save to pushSubscriptions table
    console.log(`Saving push subscription for user ${userId}:`, subscription.endpoint);
  }

  async removePushSubscription(userId: string, endpoint: string): Promise<void> {
    // Mock implementation - would remove from pushSubscriptions table
    console.log(`Removing push subscription for user ${userId}:`, endpoint);
  }

  async getUserPushSubscriptions(userId: string): Promise<any[]> {
    // Mock implementation - would query pushSubscriptions table
    console.log(`Getting push subscriptions for user ${userId}`);
    return [];
  }

  async getAllPushSubscriptions(): Promise<Array<{ userId: string; subscription: any }>> {
    // Mock implementation - would query all active pushSubscriptions
    console.log('Getting all push subscriptions');
    return [];
  }

  async getUserNotificationPreferences(userId: string): Promise<any> {
    // Mock implementation - would query notificationPreferences table
    console.log(`Getting notification preferences for user ${userId}`);
    return {
      pushEnabled: true,
      inAppEnabled: true,
      arbitrageAlerts: true,
      portfolioUpdates: true,
      marketAlerts: true,
      systemNotifications: true,
      newsUpdates: false
    };
  }

  async saveInAppNotification(userId: string, notification: any): Promise<void> {
    // Mock implementation - would save to inAppNotifications table
    console.log(`Saving in-app notification for user ${userId}:`, notification.title);
  }

  async updateUserAlertMetrics(userId: string, metrics: any): Promise<void> {
    // Mock implementation - would update userAlertMetrics table
    console.log(`Updating alert metrics for user ${userId}:`, metrics);
  }

  async logAlertMetrics(metrics: any): Promise<void> {
    // Mock implementation - would save to alertMetrics table
    console.log('Logging alert metrics:', metrics);
  }

  async getAllUserProfiles(): Promise<any[]> {
    // Mock implementation - would join users with preferences and behavior data
    console.log('Getting all user profiles');
    const allUsers = await db.select().from(users).where(eq(users.isActive, true));
    
    return allUsers.map(user => ({
      id: user.externalId,
      preferences: {
        sports: [],
        minProfitMargin: 1.0,
        maxStakeAmount: 1000,
        riskTolerance: user.riskProfile || 'moderate',
        tradingStyle: 'balanced',
        timePreferences: {
          startHour: 8,
          endHour: 22,
          timezone: user.timezone || 'UTC'
        }
      },
      behavior: {
        avgSessionDuration: 30,
        preferredMarkets: ['1X2', 'Over/Under'],
        successRate: parseFloat(user.winRate || '0') / 100,
        avgProfit: parseFloat(user.totalProfit || '0'),
        lastActiveAt: user.updatedAt || new Date()
      }
    }));
  }

  async getStatsLive(): Promise<any> {
    // Mock implementation for live stats
    console.log('Getting live stats');
    return {
      totalOpportunities: 150,
      arbitrageCount: 45,
      valueBetCount: 80,
      scalpingCount: 25,
      avgProfitMargin: 2.8,
      totalVolume: 125000,
      activeBookmakers: 248
    };
  }

  async getStatsPrematch(): Promise<any> {
    // Mock implementation for pre-match stats
    console.log('Getting pre-match stats');
    return {
      totalOpportunities: 320,
      arbitrageCount: 95,
      valueBetCount: 180,
      scalpingCount: 45,
      avgProfitMargin: 1.9,
      totalVolume: 280000,
      activeBookmakers: 398
    };
  }
}

export const storage = new DatabaseStorage();