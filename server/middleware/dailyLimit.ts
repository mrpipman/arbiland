import { Request, Response, NextFunction } from 'express';
import { CacheManager } from '../cache';

export interface DailyLimitRequest extends Request {
  user?: { id: string };
}

export interface DailyLimitStatus {
  userId: string;
  betsCount: number;
  avgBetSize: number;
  dynamicCap: number;
  remainingBets: number;
  isNearingCap: boolean;
  isCapped: boolean;
}

export class DailyLimitMiddleware {
  private minCap = 20;
  private maxCap = 50;
  private warningThreshold = 10;

  async handle(req: DailyLimitRequest, res: Response, next: NextFunction): Promise<void> {
    if (!req.user?.id) {
      return next();
    }

    const userId = req.user.id;
    
    try {
      const status = await this.getDailyLimitStatus(userId);
      
      if (status.isCapped) {
        res.status(403).json({
          error: 'Daily limit reached',
          message: 'You have reached your daily betting limit. Please try again tomorrow.',
          status: {
            remainingBets: 0,
            dailyCap: status.dynamicCap,
            message: 'Daily betting limit exceeded - soft stop active'
          }
        });
        return;
      }

      if (status.isNearingCap) {
        // Add warning header for client to show alert
        res.setHeader('X-Betting-Warning', JSON.stringify({
          type: 'approaching_cap',
          remainingBets: status.remainingBets,
          message: `Approaching daily limit: ${status.remainingBets} bets remaining`
        }));
      }

      // Add daily limit info to request for other middleware
      (req as any).dailyLimitStatus = status;
      
      next();
    } catch (error) {
      console.error('Daily limit middleware error:', error);
      // Continue on error to not block requests
      next();
    }
  }

  async getDailyLimitStatus(userId: string): Promise<DailyLimitStatus> {
    const today = new Date().toISOString().split('T')[0];
    const betsCountKey = `betsCount:${userId}:${today}`;
    const avgBetSizeKey = `avgBetSize:${userId}`;
    
    const betsCount = (await CacheManager.get(betsCountKey) as number) || 0;
    const avgBetSize = (await CacheManager.get(avgBetSizeKey) as number) || 100; // Default €100
    
    // Calculate dynamic daily cap
    const dynamicCap = Math.min(this.maxCap, Math.max(this.minCap, Math.floor(1000 / avgBetSize)));
    
    const remainingBets = Math.max(0, dynamicCap - betsCount);
    const isNearingCap = remainingBets <= this.warningThreshold && remainingBets > 0;
    const isCapped = remainingBets <= 0;

    return {
      userId,
      betsCount,
      avgBetSize,
      dynamicCap,
      remainingBets,
      isNearingCap,
      isCapped
    };
  }

  async recordBet(userId: string, betSize: number): Promise<void> {
    const today = new Date().toISOString().split('T')[0];
    const betsCountKey = `betsCount:${userId}:${today}`;
    const avgBetSizeKey = `avgBetSize:${userId}`;
    const totalBetSizeKey = `totalBetSize:${userId}`;
    
    // Increment bet count
    const currentCount = (await CacheManager.get(betsCountKey) as number) || 0;
    await CacheManager.set(betsCountKey, currentCount + 1, 24 * 60 * 60); // 24 hours
    
    // Update average bet size (exponential moving average)
    const currentAvg = (await CacheManager.get(avgBetSizeKey) as number) || betSize;
    const alpha = 0.1; // Smoothing factor
    const newAvg = alpha * betSize + (1 - alpha) * currentAvg;
    await CacheManager.set(avgBetSizeKey, newAvg, 30 * 24 * 60 * 60); // 30 days
    
    // Log daily limit event
    const status = await this.getDailyLimitStatus(userId);
    
    const event = {
      event: 'DailyLimitUpdate',
      userId,
      betSize,
      betsCount: currentCount + 1,
      avgBetSize: newAvg,
      dynamicCap: status.dynamicCap,
      remainingBets: status.remainingBets - 1, // After this bet
      timestamp: new Date().toISOString()
    };

    console.log('[ANALYTICS_EVENT]', JSON.stringify(event));
  }
}

export const dailyLimitMiddleware = new DailyLimitMiddleware();