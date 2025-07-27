import { CacheManager } from '../cache';

export interface BookmakerWeight {
  id: string;
  name: string;
  weight: number;
  historicalROI: number;
  payoutSpeed: number;
  recentUtilization: number;
  isActive: boolean;
}

export class BetRouter {
  private async getBookmakerWeights(userId: string): Promise<BookmakerWeight[]> {
    // Mock bookmaker data with realistic weights
    return [
      {
        id: 'bet365',
        name: 'Bet365',
        weight: 0.35,
        historicalROI: 0.82,
        payoutSpeed: 0.95,
        recentUtilization: Math.random() * 0.8,
        isActive: true
      },
      {
        id: 'pinnacle',
        name: 'Pinnacle',
        weight: 0.30,
        historicalROI: 0.88,
        payoutSpeed: 0.90,
        recentUtilization: Math.random() * 0.7,
        isActive: true
      },
      {
        id: 'william-hill',
        name: 'William Hill',
        weight: 0.20,
        historicalROI: 0.78,
        payoutSpeed: 0.85,
        recentUtilization: Math.random() * 0.6,
        isActive: true
      },
      {
        id: 'betfair',
        name: 'Betfair',
        weight: 0.15,
        historicalROI: 0.75,
        payoutSpeed: 0.88,
        recentUtilization: Math.random() * 0.5,
        isActive: Math.random() > 0.3 // 70% chance of being active
      }
    ];
  }

  async getNextBookmaker(userId: string): Promise<{
    bookmakerId: string;
    affiliateUrl: string;
    bonusOffer: string;
    commission: number;
  }> {
    const weights = await this.getBookmakerWeights(userId);
    const activeBookmakers = weights.filter(b => b.isActive);
    
    if (activeBookmakers.length === 0) {
      throw new Error('No active bookmakers available');
    }

    // Prioritize bookmakers with higher affiliate commissions
    const scoredBookmakers = activeBookmakers.map(bookmaker => ({
      ...bookmaker,
      selectionScore: (bookmaker.weight * (1 - bookmaker.recentUtilization)) + 
                     (bookmaker.affiliateCommission * 0.1) // Bonus for higher commissions
    }));

    scoredBookmakers.sort((a, b) => b.selectionScore - a.selectionScore);
    
    const topCandidates = scoredBookmakers.slice(0, Math.min(3, scoredBookmakers.length));
    const selected = topCandidates[Math.floor(Math.random() * topCandidates.length)];

    await this.updateUtilization(userId, selected.id);
    
    // Generate affiliate URL with tracking
    const affiliateUrl = this.generateAffiliateUrl(selected, userId);
    
    console.log(`[BET_ROUTER] Selected ${selected.name} (score: ${selected.selectionScore.toFixed(3)}, commission: ${selected.affiliateCommission}%) for user ${userId}`);
    
    return {
      bookmakerId: selected.id,
      affiliateUrl,
      bonusOffer: selected.currentBonusOffer || '',
      commission: selected.affiliateCommission || 0
    };
  }

  private generateAffiliateUrl(bookmaker: any, userId: string): string {
    const trackingParams = new URLSearchParams({
      ref: 'arbiboard',
      user_id: userId,
      campaign: 'arbitrage_signup',
      medium: 'platform'
    });
    
    return `${bookmaker.affiliateBaseUrl}?${trackingParams.toString()}`;
  }

  private async updateUtilization(userId: string, bookmakerId: string): Promise<void> {
    const utilizationKey = `utilization:${userId}:${bookmakerId}`;
    const currentUtilization = (await CacheManager.get(utilizationKey) as number) || 0;
    const newUtilization = Math.min(1.0, currentUtilization + 0.1); // Increase by 10%
    
    await CacheManager.set(utilizationKey, newUtilization, 60 * 60); // 1 hour decay
    
    // Log selection event
    const selectionEvent = {
      event: 'BookmakerSelected',
      userId,
      bookmakerId,
      utilization: newUtilization,
      timestamp: new Date().toISOString()
    };
    
    console.log('[ANALYTICS_EVENT]', JSON.stringify(selectionEvent));
  }

  async getBookmakerOptions(userId: string): Promise<BookmakerWeight[]> {
    return await this.getBookmakerWeights(userId);
  }

  async getBookmakerQueue(userId: string): Promise<any> {
    const weights = await this.getBookmakerWeights(userId);
    const activeBookmakers = weights.filter(b => b.isActive);
    
    const scoredBookmakers = activeBookmakers.map(bookmaker => ({
      ...bookmaker,
      selectionScore: bookmaker.weight * (1 - bookmaker.recentUtilization),
      queuePosition: 0 // Will be set below
    }));

    scoredBookmakers.sort((a, b) => b.selectionScore - a.selectionScore);
    
    // Assign queue positions
    scoredBookmakers.forEach((bookmaker, index) => {
      bookmaker.queuePosition = index + 1;
    });

    return {
      queue: scoredBookmakers,
      totalActive: activeBookmakers.length,
      lastUpdated: new Date().toISOString()
    };
  }
}

export const betRouter = new BetRouter();