
import { betRouter } from './betRouter';
import { cooldownMiddleware } from '../middleware/cooldown';
import { dailyLimitMiddleware } from '../middleware/dailyLimit';
import { lossProfileMiddleware } from '../middleware/lossProfile';
import { supervisionMiddleware } from '../middleware/supervision';
import { deviceCheckMiddleware } from '../middleware/deviceCheck';
import { redis } from '../cache';
import { storage } from '../storage';

interface BetRequest {
  userId: string;
  eventId: string;
  market: string;
  selection: string;
  odds: number;
  stake: number;
  bookmakerId?: string;
}

interface BetResult {
  success: boolean;
  betId?: string;
  bookmakerId?: string;
  message: string;
  executionTime: number;
  metadata: any;
}

export class BetExecutorService {
  async executeBet(request: BetRequest): Promise<BetResult> {
    const startTime = Date.now();
    
    try {
      // 1. Get optimal bookmaker if not specified
      const bookmakerId = request.bookmakerId || await betRouter.getNextBookmaker(request.userId);
      
      if (!bookmakerId) {
        return {
          success: false,
          message: 'No available bookmaker found',
          executionTime: Date.now() - startTime,
          metadata: { step: 'bookmaker_selection' }
        };
      }
      
      // 2. Execute the bet placement
      const betResult = await this.placeBetWithBookmaker(bookmakerId, request);
      
      if (betResult.success) {
        // 3. Update tracking data
        await this.updateBetTracking(request.userId, {
          ...request,
          bookmakerId,
          betId: betResult.betId,
          profit: betResult.profit,
          timestamp: new Date()
        });
        
        // 4. Update bookmaker performance
        await betRouter.updateBookmakerPerformance(request.userId, bookmakerId, {
          roi: betResult.roi,
          paymentSpeed: betResult.paymentSpeed
        });
        
        // 5. Update daily limits
        await dailyLimitMiddleware.incrementDailyBets(request.userId, request.stake);
        
        // 6. Update rolling ROI for loss profile
        await lossProfileMiddleware.updateRollingBets(request.userId, {
          stake: request.stake,
          profit: betResult.profit || 0,
          timestamp: new Date().toISOString()
        });
      }
      
      return {
        success: betResult.success,
        betId: betResult.betId,
        bookmakerId,
        message: betResult.message,
        executionTime: Date.now() - startTime,
        metadata: {
          odds: request.odds,
          stake: request.stake,
          expectedProfit: (request.odds - 1) * request.stake,
          ...betResult.metadata
        }
      };
      
    } catch (error) {
      console.error('Bet execution error:', error);
      return {
        success: false,
        message: 'Bet execution failed',
        executionTime: Date.now() - startTime,
        metadata: { error: error.message }
      };
    }
  }
  
  private async placeBetWithBookmaker(bookmakerId: string, request: BetRequest): Promise<any> {
    // Simulate bet placement with bookmaker
    const bookmaker = await storage.getBookmaker(bookmakerId);
    
    if (!bookmaker) {
      throw new Error('Bookmaker not found');
    }
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 100 + Math.random() * 500));
    
    // Simulate success/failure
    const success = Math.random() > 0.05; // 95% success rate
    
    if (success) {
      const betId = `bet_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      const profit = Math.random() > 0.6 ? (request.odds - 1) * request.stake : -request.stake;
      
      // Store bet in database
      await storage.createBet({
        id: betId,
        userId: request.userId,
        eventId: request.eventId,
        bookmakerId,
        market: request.market,
        selection: request.selection,
        odds: request.odds,
        stake: request.stake,
        status: 'placed',
        placedAt: new Date(),
        potentialReturn: request.odds * request.stake
      });
      
      return {
        success: true,
        betId,
        profit,
        roi: (profit / request.stake) * 100,
        paymentSpeed: 2 + Math.random() * 22, // 2-24 hours
        message: 'Bet placed successfully',
        metadata: { bookmaker: bookmaker.name }
      };
    } else {
      return {
        success: false,
        message: 'Bet rejected by bookmaker',
        metadata: { 
          bookmaker: bookmaker.name,
          reason: 'odds_changed'
        }
      };
    }
  }
  
  private async updateBetTracking(userId: string, betData: any) {
    // Update session tracking
    const sessionKey = `session:${userId}:${new Date().toISOString().split('T')[0]}`;
    await redis.lpush(sessionKey, JSON.stringify(betData));
    await redis.expire(sessionKey, 86400 * 7); // 7 days
    
    // Update performance metrics
    const performanceKey = `performance:${userId}`;
    const current = await redis.get(performanceKey);
    const perf = current ? JSON.parse(current) : {
      totalBets: 0,
      totalStake: 0,
      totalProfit: 0,
      winRate: 0
    };
    
    perf.totalBets += 1;
    perf.totalStake += betData.stake;
    perf.totalProfit += betData.profit || 0;
    perf.winRate = perf.totalProfit > 0 ? (perf.totalProfit / perf.totalStake) * 100 : 0;
    
    await redis.setex(performanceKey, 86400 * 30, JSON.stringify(perf));
  }
  
  async getBettingStatus(userId: string): Promise<any> {
    const [performance, dailyCount, lastActivity] = await Promise.all([
      redis.get(`performance:${userId}`),
      redis.get(`dailyBets:${userId}:${new Date().toISOString().split('T')[0]}`),
      redis.get(`lastActivity:${userId}`)
    ]);
    
    return {
      performance: performance ? JSON.parse(performance) : null,
      dailyBets: dailyCount ? parseInt(dailyCount) : 0,
      lastActivity: lastActivity ? new Date(parseInt(lastActivity)) : null,
      isActive: lastActivity && (Date.now() - parseInt(lastActivity)) < 300000 // 5 minutes
    };
  }
}

export const betExecutor = new BetExecutorService();
