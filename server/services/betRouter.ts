
import { redis } from '../cache';
import { storage } from '../storage';

interface BookmakerPerformance {
  id: string;
  name: string;
  roi: number;
  paymentSpeed: number; // hours
  reliability: number; // 0-1
  recentUsage: number;
  weight: number;
}

export class BetRouterService {
  private readonly USAGE_DECAY = 0.9; // Usage decay factor per hour
  
  async getNextBookmaker(userId: string): Promise<string | null> {
    try {
      const bookmakers = await this.getBookmakerPerformances(userId);
      if (bookmakers.length === 0) return null;
      
      // Calculate weighted scores
      const scoredBookmakers = bookmakers.map(bm => ({
        ...bm,
        score: this.calculateScore(bm)
      }));
      
      // Sort by score (higher is better)
      scoredBookmakers.sort((a, b) => b.score - a.score);
      
      // Select top bookmaker
      const selected = scoredBookmakers[0];
      
      // Update usage
      await this.updateBookmakerUsage(userId, selected.id);
      
      return selected.id;
      
    } catch (error) {
      console.error('Bet router error:', error);
      return null;
    }
  }
  
  private async getBookmakerPerformances(userId: string): Promise<BookmakerPerformance[]> {
    const bookmakers = await storage.getBookmakers(100);
    const performances: BookmakerPerformance[] = [];
    
    for (const bm of bookmakers.bookmakers) {
      const perfKey = `perf:${userId}:${bm.id}`;
      const usageKey = `usage:${userId}:${bm.id}`;
      
      const [perfData, usageData] = await Promise.all([
        redis.get(perfKey),
        redis.get(usageKey)
      ]);
      
      const perf = perfData ? JSON.parse(perfData) : {
        roi: 0.05, // Default 5% ROI
        paymentSpeed: 24, // Default 24h
        reliability: 0.95 // Default 95%
      };
      
      const usage = usageData ? parseFloat(usageData) : 0;
      
      performances.push({
        id: bm.id,
        name: bm.name,
        roi: perf.roi,
        paymentSpeed: perf.paymentSpeed,
        reliability: perf.reliability,
        recentUsage: usage,
        weight: this.calculateWeight(perf)
      });
    }
    
    return performances;
  }
  
  private calculateWeight(perf: any): number {
    // Weight = ROI factor × Speed factor × Reliability factor
    const roiFactor = Math.min(perf.roi * 10, 2); // Cap at 2x
    const speedFactor = Math.max(0.1, 48 / perf.paymentSpeed); // Faster = better
    const reliabilityFactor = perf.reliability;
    
    return roiFactor * speedFactor * reliabilityFactor;
  }
  
  private calculateScore(bm: BookmakerPerformance): number {
    // Score = Weight / (1 + Usage penalty)
    const usagePenalty = bm.recentUsage * 0.5;
    return bm.weight / (1 + usagePenalty);
  }
  
  private async updateBookmakerUsage(userId: string, bookmakerId: string) {
    const usageKey = `usage:${userId}:${bookmakerId}`;
    const current = await redis.get(usageKey);
    const newUsage = (current ? parseFloat(current) : 0) + 1;
    
    await redis.setex(usageKey, 3600, newUsage.toString()); // 1h expiry
  }
  
  async updateBookmakerPerformance(userId: string, bookmakerId: string, metrics: {
    roi?: number;
    paymentSpeed?: number;
    reliability?: number;
  }) {
    const perfKey = `perf:${userId}:${bookmakerId}`;
    const current = await redis.get(perfKey);
    const perf = current ? JSON.parse(current) : {};
    
    const updated = { ...perf, ...metrics };
    await redis.setex(perfKey, 86400 * 7, JSON.stringify(updated)); // 7 days
  }
}

export const betRouter = new BetRouterService();
