
import { Request, Response, NextFunction } from 'express';
import { redis } from '../cache';

interface DailyLimitRequest extends Request {
  user?: { id: string };
}

export class DailyLimitMiddleware {
  private readonly MIN_DAILY_BETS = 20;
  private readonly MAX_DAILY_BETS = 50;
  private readonly BANKROLL_DIVISOR = 1000;
  private readonly WARNING_THRESHOLD = 10;

  async handle(req: DailyLimitRequest, res: Response, next: NextFunction) {
    if (!req.user?.id) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const userId = req.user.id;
    const today = new Date().toISOString().split('T')[0];
    
    try {
      const [betsCount, avgBetSize] = await Promise.all([
        this.getDailyBetsCount(userId, today),
        this.getAverageBetSize(userId)
      ]);
      
      const dynamicLimit = this.calculateDynamicLimit(avgBetSize);
      const remaining = dynamicLimit - betsCount;
      
      // Check if limit exceeded
      if (betsCount >= dynamicLimit) {
        return this.handleLimitExceeded(res, userId, betsCount, dynamicLimit);
      }
      
      // Send warning if approaching limit
      if (remaining <= this.WARNING_THRESHOLD) {
        await this.sendApproachingCapAlert(userId, remaining);
      }
      
      // Add limit info to request
      req.dailyLimitInfo = {
        betsCount,
        limit: dynamicLimit,
        remaining,
        avgBetSize
      };
      
      next();
      
    } catch (error) {
      console.error('Daily limit middleware error:', error);
      next(); // Allow request on errors
    }
  }
  
  private calculateDynamicLimit(avgBetSize: number): number {
    if (avgBetSize <= 0) return this.MIN_DAILY_BETS;
    
    const calculated = Math.floor(this.BANKROLL_DIVISOR / avgBetSize);
    return Math.min(this.MAX_DAILY_BETS, Math.max(this.MIN_DAILY_BETS, calculated));
  }
  
  private async getDailyBetsCount(userId: string, date: string): Promise<number> {
    const key = `dailyBets:${userId}:${date}`;
    const count = await redis.get(key);
    return count ? parseInt(count) : 0;
  }
  
  private async getAverageBetSize(userId: string): Promise<number> {
    const key = `avgBetSize:${userId}`;
    const size = await redis.get(key);
    return size ? parseFloat(size) : 50; // Default $50
  }
  
  private async handleLimitExceeded(res: Response, userId: string, betsCount: number, limit: number) {
    // Soft stop - suggest pause instead of hard error
    await this.logEvent(userId, 'DailyLimitReached', { betsCount, limit });
    
    return res.status(200).json({
      softStop: true,
      message: 'Daily betting limit reached. Consider taking a break.',
      suggestion: 'Review your performance and resume tomorrow.',
      betsCount,
      limit,
      canContinue: false
    });
  }
  
  private async sendApproachingCapAlert(userId: string, remaining: number) {
    await this.logEvent(userId, 'ApproachingDailyLimit', { remaining });
    
    // Send client alert
    const alertKey = `alert:${userId}:dailyLimit`;
    await redis.setex(alertKey, 3600, JSON.stringify({
      type: 'warning',
      message: `${remaining} bets remaining today`,
      timestamp: new Date().toISOString()
    }));
  }
  
  async incrementDailyBets(userId: string, betSize: number) {
    const today = new Date().toISOString().split('T')[0];
    const dayKey = `dailyBets:${userId}:${today}`;
    
    // Increment daily count
    await redis.incr(dayKey);
    await redis.expire(dayKey, 86400); // 24h expiry
    
    // Update average bet size
    await this.updateAverageBetSize(userId, betSize);
  }
  
  private async updateAverageBetSize(userId: string, newBetSize: number) {
    const avgKey = `avgBetSize:${userId}`;
    const countKey = `betCount:${userId}`;
    
    const [currentAvg, totalBets] = await Promise.all([
      redis.get(avgKey),
      redis.get(countKey)
    ]);
    
    const avg = currentAvg ? parseFloat(currentAvg) : 0;
    const count = totalBets ? parseInt(totalBets) : 0;
    
    const newAvg = (avg * count + newBetSize) / (count + 1);
    
    await Promise.all([
      redis.setex(avgKey, 86400 * 30, newAvg.toString()), // 30 days
      redis.incr(countKey)
    ]);
  }
  
  private async logEvent(userId: string, event: string, data: any) {
    const eventKey = `event:${userId}:${Date.now()}`;
    await redis.setex(eventKey, 86400, JSON.stringify({
      event,
      timestamp: new Date().toISOString(),
      data
    }));
  }
}

export const dailyLimitMiddleware = new DailyLimitMiddleware();
