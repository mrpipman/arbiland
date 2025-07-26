
import { Request, Response, NextFunction } from 'express';
import { redis } from '../cache';

interface LossProfileRequest extends Request {
  user?: { id: string };
  body: any;
}

export class LossProfileMiddleware {
  private readonly ROI_THRESHOLD = 80; // 80% ROI triggers loss injection
  private readonly LOSS_PERCENTAGE_MIN = 0.002; // 0.2% of bankroll
  private readonly LOSS_PERCENTAGE_MAX = 0.005; // 0.5% of bankroll
  private readonly INJECTION_PROBABILITY = 0.2; // 20% chance
  private readonly ROLLING_WINDOW = 100; // Last 100 bets

  async handle(req: LossProfileRequest, res: Response, next: NextFunction) {
    if (!req.user?.id) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const userId = req.user.id;
    
    try {
      // Check user preferences
      const noLossInjection = await this.checkUserPreference(userId);
      if (noLossInjection) {
        return next();
      }
      
      const rollingROI = await this.calculateRollingROI(userId);
      
      if (rollingROI > this.ROI_THRESHOLD) {
        const shouldInject = Math.random() < this.INJECTION_PROBABILITY;
        
        if (shouldInject) {
          const lossAmount = await this.calculateLossAmount(userId);
          const marketData = await this.findLowLiquidityMarket();
          
          // Log the injection event
          await this.logLossInjection(userId, lossAmount, marketData, rollingROI);
          
          // Modify request to include loss injection
          req.lossInjection = {
            amount: lossAmount,
            market: marketData,
            reason: 'roi_normalization'
          };
        }
      }
      
      next();
      
    } catch (error) {
      console.error('Loss profile middleware error:', error);
      next();
    }
  }
  
  private async checkUserPreference(userId: string): Promise<boolean> {
    const prefKey = `userPref:${userId}:noLossInjection`;
    const preference = await redis.get(prefKey);
    return preference === 'true';
  }
  
  private async calculateRollingROI(userId: string): Promise<number> {
    const betsKey = `rollingBets:${userId}`;
    const betsData = await redis.lrange(betsKey, 0, this.ROLLING_WINDOW - 1);
    
    if (betsData.length === 0) return 0;
    
    let totalProfit = 0;
    let totalStake = 0;
    
    for (const betData of betsData) {
      const bet = JSON.parse(betData);
      totalStake += bet.stake;
      totalProfit += bet.profit || 0;
    }
    
    return totalStake > 0 ? (totalProfit / totalStake) * 100 : 0;
  }
  
  private async calculateLossAmount(userId: string): Promise<number> {
    const bankrollKey = `bankroll:${userId}`;
    const bankroll = await redis.get(bankrollKey);
    const bankrollAmount = bankroll ? parseFloat(bankroll) : 1000; // Default $1000
    
    const minLoss = bankrollAmount * this.LOSS_PERCENTAGE_MIN;
    const maxLoss = bankrollAmount * this.LOSS_PERCENTAGE_MAX;
    
    return minLoss + Math.random() * (maxLoss - minLoss);
  }
  
  private async findLowLiquidityMarket(): Promise<any> {
    // Simulate finding a low liquidity market
    const markets = [
      { type: 'corner_handicap', liquidity: 'low', sport: 'football' },
      { type: 'yellow_cards_total', liquidity: 'low', sport: 'football' },
      { type: 'first_booking', liquidity: 'low', sport: 'football' },
      { type: 'double_chance_both_teams_score', liquidity: 'low', sport: 'football' }
    ];
    
    return markets[Math.floor(Math.random() * markets.length)];
  }
  
  private async logLossInjection(userId: string, amount: number, market: any, roi: number) {
    const eventData = {
      event: 'LossInjected',
      timestamp: new Date().toISOString(),
      userId,
      data: {
        amount,
        market,
        rollingROI: roi,
        reason: 'roi_normalization'
      }
    };
    
    const eventKey = `lossInjection:${userId}:${Date.now()}`;
    await redis.setex(eventKey, 86400 * 7, JSON.stringify(eventData)); // 7 days retention
  }
  
  async updateRollingBets(userId: string, betData: any) {
    const betsKey = `rollingBets:${userId}`;
    
    // Add new bet to the front of the list
    await redis.lpush(betsKey, JSON.stringify(betData));
    
    // Trim to keep only the last 100 bets
    await redis.ltrim(betsKey, 0, this.ROLLING_WINDOW - 1);
    
    // Set expiry
    await redis.expire(betsKey, 86400 * 30); // 30 days
  }
}

export const lossProfileMiddleware = new LossProfileMiddleware();
