import { Router } from 'express';
import { z } from 'zod';
import { db } from './db';
import { eq, desc, and, sql } from 'drizzle-orm';

// Schema for Partner API Feed
const PartnerFeedSchema = z.object({
  partnerId: z.string(),
  feedName: z.string(),
  description: z.string(),
  apiEndpoint: z.string().url(),
  authMethod: z.enum(['api_key', 'oauth', 'basic_auth', 'bearer_token']),
  dataFormat: z.enum(['json', 'xml', 'csv']),
  updateFrequency: z.enum(['real_time', 'minute', 'hourly', 'daily']),
  categories: z.array(z.string()),
  pricing: z.object({
    model: z.enum(['free', 'flat_rate', 'usage_based', 'revenue_share']),
    basePrice: z.number().optional(),
    revenueSharePercent: z.number().min(0).max(100).optional(),
    pricePerRequest: z.number().optional()
  }),
  sampleData: z.record(z.any()),
  documentation: z.string(),
  status: z.enum(['active', 'inactive', 'pending_approval'])
});

const PartnerRegistrationSchema = z.object({
  companyName: z.string(),
  contactEmail: z.string().email(),
  website: z.string().url().optional(),
  description: z.string(),
  apiCapabilities: z.array(z.string()),
  businessModel: z.enum(['data_provider', 'odds_provider', 'analytics', 'tools', 'payment']),
  tier: z.enum(['bronze', 'silver', 'gold', 'platinum'])
});

interface PartnerFeed {
  id: string;
  partnerId: string;
  feedName: string;
  description: string;
  apiEndpoint: string;
  authMethod: string;
  dataFormat: string;
  updateFrequency: string;
  categories: string[];
  pricing: {
    model: string;
    basePrice?: number;
    revenueSharePercent?: number;
    pricePerRequest?: number;
  };
  sampleData: Record<string, any>;
  documentation: string;
  status: string;
  createdAt: Date;
  totalRequests: number;
  revenue: number;
  rating: number;
  reviews: number;
}

interface Partner {
  id: string;
  companyName: string;
  contactEmail: string;
  website?: string;
  description: string;
  apiCapabilities: string[];
  businessModel: string;
  tier: string;
  joinedAt: Date;
  totalFeeds: number;
  totalRevenue: number;
  rating: number;
  status: string;
}

class PartnerMarketplace {
  private partners: Map<string, Partner> = new Map();
  private feeds: Map<string, PartnerFeed> = new Map();
  private subscriptions: Map<string, { userId: number; feedId: string; subscribedAt: Date; usage: number }[]> = new Map();

  constructor() {
    this.initializeMockData();
  }

  private initializeMockData(): void {
    // Mock Partners
    const mockPartners: Partner[] = [
      {
        id: 'odds_master_pro',
        companyName: 'OddsMaster Pro',
        contactEmail: 'api@oddsmaster.com',
        website: 'https://oddsmaster.com',
        description: 'Real-time odds feed from 50+ bookmakers worldwide',
        apiCapabilities: ['odds_feed', 'live_updates', 'historical_data'],
        businessModel: 'data_provider',
        tier: 'platinum',
        joinedAt: new Date('2024-01-15'),
        totalFeeds: 3,
        totalRevenue: 15420.50,
        rating: 4.8,
        status: 'active'
      },
      {
        id: 'bet_analytics_hub',
        companyName: 'BetAnalytics Hub',
        contactEmail: 'partners@betanalytics.io',
        website: 'https://betanalytics.io',
        description: 'Advanced betting analytics and ML predictions',
        apiCapabilities: ['predictions', 'analytics', 'value_bets'],
        businessModel: 'analytics',
        tier: 'gold',
        joinedAt: new Date('2024-02-01'),
        totalFeeds: 2,
        totalRevenue: 8750.25,
        rating: 4.6,
        status: 'active'
      },
      {
        id: 'crypto_betting_bridge',
        companyName: 'CryptoBetting Bridge',
        contactEmail: 'dev@cryptobridge.bet',
        website: 'https://cryptobridge.bet',
        description: 'Cryptocurrency payment processing for betting platforms',
        apiCapabilities: ['crypto_payments', 'wallet_integration', 'instant_settlements'],
        businessModel: 'payment',
        tier: 'silver',
        joinedAt: new Date('2024-03-10'),
        totalFeeds: 1,
        totalRevenue: 3200.75,
        rating: 4.4,
        status: 'active'
      }
    ];

    // Mock Feeds
    const mockFeeds: PartnerFeed[] = [
      {
        id: 'om_live_odds',
        partnerId: 'odds_master_pro',
        feedName: 'Live Odds Stream',
        description: 'Real-time odds updates from 50+ bookmakers with sub-second latency',
        apiEndpoint: 'https://api.oddsmaster.com/v2/live-odds',
        authMethod: 'api_key',
        dataFormat: 'json',
        updateFrequency: 'real_time',
        categories: ['odds', 'live_data', 'sports'],
        pricing: {
          model: 'usage_based',
          pricePerRequest: 0.002
        },
        sampleData: {
          event_id: 'evt_12345',
          sport: 'football',
          home_team: 'Manchester United',
          away_team: 'Liverpool',
          odds: {
            bet365: { home: 2.1, draw: 3.4, away: 3.2 },
            william_hill: { home: 2.05, draw: 3.5, away: 3.3 }
          },
          timestamp: '2025-01-23T17:30:00Z'
        },
        documentation: 'Comprehensive API with WebSocket support for real-time updates',
        status: 'active',
        createdAt: new Date('2024-01-20'),
        totalRequests: 1250000,
        revenue: 2500.00,
        rating: 4.9,
        reviews: 28
      },
      {
        id: 'bah_value_predictions',
        partnerId: 'bet_analytics_hub',
        feedName: 'Value Bet Predictions',
        description: 'ML-powered value bet identification with confidence scores',
        apiEndpoint: 'https://api.betanalytics.io/v1/value-predictions',
        authMethod: 'bearer_token',
        dataFormat: 'json',
        updateFrequency: 'hourly',
        categories: ['predictions', 'value_bets', 'analytics'],
        pricing: {
          model: 'revenue_share',
          revenueSharePercent: 15
        },
        sampleData: {
          prediction_id: 'pred_78901',
          event: 'Arsenal vs Chelsea',
          recommendation: 'over_2.5_goals',
          confidence: 0.78,
          expected_value: 8.5,
          recommended_stake: 2.3,
          analysis: 'Historical data shows 72% over 2.5 in last 10 meetings'
        },
        documentation: 'Advanced ML models with backtesting data and performance metrics',
        status: 'active',
        createdAt: new Date('2024-02-05'),
        totalRequests: 85000,
        revenue: 1275.50,
        rating: 4.7,
        reviews: 15
      },
      {
        id: 'cbb_crypto_gateway',
        partnerId: 'crypto_betting_bridge',
        feedName: 'Crypto Payment Gateway',
        description: 'Instant cryptocurrency payments with 50+ supported coins',
        apiEndpoint: 'https://api.cryptobridge.bet/v1/payments',
        authMethod: 'oauth',
        dataFormat: 'json',
        updateFrequency: 'real_time',
        categories: ['payments', 'cryptocurrency', 'settlement'],
        pricing: {
          model: 'flat_rate',
          basePrice: 99.99
        },
        sampleData: {
          payment_id: 'pay_crypto_456',
          amount: 0.0045,
          currency: 'BTC',
          fiat_equivalent: 245.80,
          status: 'confirmed',
          confirmations: 3,
          fee: 0.0001
        },
        documentation: 'Secure crypto payment processing with instant settlements',
        status: 'active',
        createdAt: new Date('2024-03-15'),
        totalRequests: 45000,
        revenue: 899.91,
        rating: 4.5,
        reviews: 8
      }
    ];

    mockPartners.forEach(partner => this.partners.set(partner.id, partner));
    mockFeeds.forEach(feed => this.feeds.set(feed.id, feed));
  }

  // Partner Management
  async registerPartner(data: z.infer<typeof PartnerRegistrationSchema>): Promise<Partner> {
    const partnerId = this.generateId();
    const partner: Partner = {
      id: partnerId,
      ...data,
      joinedAt: new Date(),
      totalFeeds: 0,
      totalRevenue: 0,
      rating: 0,
      status: 'pending_approval'
    };

    this.partners.set(partnerId, partner);
    return partner;
  }

  async getPartners(tier?: string): Promise<Partner[]> {
    const partners = Array.from(this.partners.values());
    return tier ? partners.filter(p => p.tier === tier) : partners;
  }

  async getPartner(id: string): Promise<Partner | null> {
    return this.partners.get(id) || null;
  }

  // Feed Management
  async createFeed(data: z.infer<typeof PartnerFeedSchema>): Promise<PartnerFeed> {
    const feedId = this.generateId();
    const feed: PartnerFeed = {
      id: feedId,
      ...data,
      createdAt: new Date(),
      totalRequests: 0,
      revenue: 0,
      rating: 0,
      reviews: 0
    };

    this.feeds.set(feedId, feed);
    
    // Update partner feed count
    const partner = this.partners.get(data.partnerId);
    if (partner) {
      partner.totalFeeds += 1;
      this.partners.set(data.partnerId, partner);
    }

    return feed;
  }

  async getFeeds(category?: string): Promise<PartnerFeed[]> {
    const feeds = Array.from(this.feeds.values());
    return category 
      ? feeds.filter(f => f.categories.includes(category))
      : feeds;
  }

  async getFeed(id: string): Promise<PartnerFeed | null> {
    return this.feeds.get(id) || null;
  }

  async getFeedsByPartner(partnerId: string): Promise<PartnerFeed[]> {
    return Array.from(this.feeds.values()).filter(f => f.partnerId === partnerId);
  }

  // Subscription Management
  async subscribeFeed(userId: number, feedId: string): Promise<boolean> {
    const feed = this.feeds.get(feedId);
    if (!feed || feed.status !== 'active') {
      throw new Error('Feed not available');
    }

    const userSubscriptions = this.subscriptions.get(userId.toString()) || [];
    
    // Check if already subscribed
    if (userSubscriptions.some(sub => sub.feedId === feedId)) {
      throw new Error('Already subscribed to this feed');
    }

    userSubscriptions.push({
      userId,
      feedId,
      subscribedAt: new Date(),
      usage: 0
    });

    this.subscriptions.set(userId.toString(), userSubscriptions);
    return true;
  }

  async getUserSubscriptions(userId: number): Promise<PartnerFeed[]> {
    const userSubs = this.subscriptions.get(userId.toString()) || [];
    const feeds: PartnerFeed[] = [];

    for (const sub of userSubs) {
      const feed = this.feeds.get(sub.feedId);
      if (feed) {
        feeds.push(feed);
      }
    }

    return feeds;
  }

  // API Proxy and Usage Tracking
  async proxyRequest(userId: number, feedId: string, endpoint: string, params: any): Promise<any> {
    const feed = this.feeds.get(feedId);
    if (!feed) {
      throw new Error('Feed not found');
    }

    // Check subscription
    const userSubs = this.subscriptions.get(userId.toString()) || [];
    const subscription = userSubs.find(sub => sub.feedId === feedId);
    if (!subscription) {
      throw new Error('Not subscribed to this feed');
    }

    // Track usage
    subscription.usage += 1;
    feed.totalRequests += 1;

    // Calculate billing
    const cost = this.calculateRequestCost(feed);
    await this.recordUsage(userId, feedId, cost);

    // In real implementation, proxy to actual partner API
    return this.mockApiResponse(feed, endpoint, params);
  }

  private calculateRequestCost(feed: PartnerFeed): number {
    switch (feed.pricing.model) {
      case 'usage_based':
        return feed.pricing.pricePerRequest || 0;
      case 'flat_rate':
        return 0; // Covered by subscription
      case 'revenue_share':
        return 0; // Calculated differently
      default:
        return 0;
    }
  }

  private async recordUsage(userId: number, feedId: string, cost: number): Promise<void> {
    // In real implementation, record to database
    console.log(`[MARKETPLACE] User ${userId} used feed ${feedId}, cost: $${cost}`);
  }

  private mockApiResponse(feed: PartnerFeed, endpoint: string, params: any): any {
    // Return sample data with some variations
    const baseData = { ...feed.sampleData };
    
    if (feed.feedName.includes('Live Odds')) {
      baseData.timestamp = new Date().toISOString();
      baseData.odds.bet365.home += (Math.random() - 0.5) * 0.1;
      baseData.odds.william_hill.home += (Math.random() - 0.5) * 0.1;
    }

    if (feed.feedName.includes('Value Predictions')) {
      baseData.confidence = Math.random() * 0.3 + 0.7;
      baseData.expected_value = Math.random() * 10 + 5;
    }

    return {
      success: true,
      data: baseData,
      metadata: {
        feed_id: feed.id,
        partner: feed.partnerId,
        timestamp: new Date().toISOString(),
        request_id: this.generateId()
      }
    };
  }

  // Analytics and Reporting
  async getMarketplaceStats(): Promise<any> {
    const totalPartners = this.partners.size;
    const totalFeeds = this.feeds.size;
    const totalRevenue = Array.from(this.feeds.values()).reduce((sum, feed) => sum + feed.revenue, 0);
    const totalRequests = Array.from(this.feeds.values()).reduce((sum, feed) => sum + feed.totalRequests, 0);

    return {
      partners: {
        total: totalPartners,
        by_tier: this.getPartnersByTier(),
        by_status: this.getPartnersByStatus()
      },
      feeds: {
        total: totalFeeds,
        by_category: this.getFeedsByCategory(),
        by_pricing_model: this.getFeedsByPricingModel()
      },
      revenue: {
        total: totalRevenue,
        by_partner: this.getRevenueByPartner()
      },
      usage: {
        total_requests: totalRequests,
        top_feeds: this.getTopFeeds()
      }
    };
  }

  private getPartnersByTier(): Record<string, number> {
    const tiers: Record<string, number> = {};
    this.partners.forEach(partner => {
      tiers[partner.tier] = (tiers[partner.tier] || 0) + 1;
    });
    return tiers;
  }

  private getPartnersByStatus(): Record<string, number> {
    const statuses: Record<string, number> = {};
    this.partners.forEach(partner => {
      statuses[partner.status] = (statuses[partner.status] || 0) + 1;
    });
    return statuses;
  }

  private getFeedsByCategory(): Record<string, number> {
    const categories: Record<string, number> = {};
    this.feeds.forEach(feed => {
      feed.categories.forEach(category => {
        categories[category] = (categories[category] || 0) + 1;
      });
    });
    return categories;
  }

  private getFeedsByPricingModel(): Record<string, number> {
    const models: Record<string, number> = {};
    this.feeds.forEach(feed => {
      models[feed.pricing.model] = (models[feed.pricing.model] || 0) + 1;
    });
    return models;
  }

  private getRevenueByPartner(): Record<string, number> {
    const revenue: Record<string, number> = {};
    this.feeds.forEach(feed => {
      revenue[feed.partnerId] = (revenue[feed.partnerId] || 0) + feed.revenue;
    });
    return revenue;
  }

  private getTopFeeds(): PartnerFeed[] {
    return Array.from(this.feeds.values())
      .sort((a, b) => b.totalRequests - a.totalRequests)
      .slice(0, 10);
  }

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }

  // Revenue Share Calculation
  async calculateRevenueShare(feedId: string, userRevenue: number): Promise<number> {
    const feed = this.feeds.get(feedId);
    if (!feed || feed.pricing.model !== 'revenue_share') {
      return 0;
    }

    const sharePercent = feed.pricing.revenueSharePercent || 0;
    const partnerShare = (userRevenue * sharePercent) / 100;

    // Update feed revenue
    feed.revenue += partnerShare;
    this.feeds.set(feedId, feed);

    // Update partner revenue
    const partner = this.partners.get(feed.partnerId);
    if (partner) {
      partner.totalRevenue += partnerShare;
      this.partners.set(feed.partnerId, partner);
    }

    return partnerShare;
  }
}

export const partnerMarketplace = new PartnerMarketplace();