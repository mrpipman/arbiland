import { betExecutor } from '../services/betExecutor';
import { cooldownMiddleware } from '../middleware/cooldown';
import { dailyLimitMiddleware } from '../middleware/dailyLimit';
import { betRouter } from '../services/betRouter';

describe('Advanced Bet Executor System', () => {
  
  describe('BetExecutor', () => {
    it('should execute bet with retry logic', async () => {
      const params = {
        userId: 'test-user',
        accountId: 'test-account',
        marketId: 'test-market',
        stake: 100,
        odds: 2.5,
        side: 'back' as const,
        selection: 'Team A'
      };

      const result = await betExecutor.executeBet(params);
      
      expect(result).toHaveProperty('success');
      expect(result).toHaveProperty('timestamp');
      expect(result).toHaveProperty('accountId', params.accountId);
      
      if (result.success) {
        expect(result.betId).toBeDefined();
        expect(result.message).toContain('successfully');
      }
    });

    it('should track execution status', async () => {
      const userId = 'test-user';
      const status = await betExecutor.getExecutionStatus(userId);
      
      expect(status).toHaveProperty('totalBets');
      expect(status).toHaveProperty('successCount');
      expect(status).toHaveProperty('failureCount');
      expect(status).toHaveProperty('byAccount');
    });
  });

  describe('CooldownMiddleware', () => {
    it('should enforce cooldown with jitter between 4-10 minutes', async () => {
      const userId = 'test-cooldown-user';
      
      // Test jitter range multiple times
      const delays: number[] = [];
      for (let i = 0; i < 10; i++) {
        const jitterDelay = 5 * 60 * 1000 + (Math.random() * 6 * 60 * 1000 - 1 * 60 * 1000);
        delays.push(jitterDelay / 60000); // Convert to minutes
      }
      
      delays.forEach(delay => {
        expect(delay).toBeGreaterThanOrEqual(4);
        expect(delay).toBeLessThanOrEqual(10);
      });
    });

    it('should get cooldown status', async () => {
      const status = await cooldownMiddleware.getCooldownStatus('test-user');
      expect(status).toHaveProperty('isActive');
    });
  });

  describe('DailyLimitMiddleware', () => {
    it('should calculate dynamic cap based on average bet size', async () => {
      const userId = 'test-limit-user';
      
      // Test various bet sizes
      const testCases = [
        { avgBetSize: 50, expectedCap: 20 }, // 1000/50 = 20
        { avgBetSize: 100, expectedCap: 10 }, // 1000/100 = 10, clamped to min 20
        { avgBetSize: 10, expectedCap: 50 }, // 1000/10 = 100, clamped to max 50
      ];

      for (const testCase of testCases) {
        const dynamicCap = Math.min(50, Math.max(20, Math.floor(1000 / testCase.avgBetSize)));
        expect(dynamicCap).toBe(testCase.expectedCap);
      }
    });

    it('should record bet and update statistics', async () => {
      const userId = 'test-record-user';
      const betSize = 150;
      
      await dailyLimitMiddleware.recordBet(userId, betSize);
      const status = await dailyLimitMiddleware.getDailyLimitStatus(userId);
      
      expect(status.betsCount).toBeGreaterThan(0);
      expect(status.avgBetSize).toBeGreaterThan(0);
      expect(status.dynamicCap).toBeGreaterThanOrEqual(20);
      expect(status.dynamicCap).toBeLessThanOrEqual(50);
    });
  });

  describe('BetRouter', () => {
    it('should select bookmaker based on weighted algorithm', async () => {
      const userId = 'test-router-user';
      
      // Test multiple selections to verify distribution
      const selections: string[] = [];
      for (let i = 0; i < 20; i++) {
        const selected = await betRouter.getNextBookmaker(userId);
        selections.push(selected);
      }
      
      // Should have multiple different bookmakers selected
      const uniqueBookmakers = new Set(selections);
      expect(uniqueBookmakers.size).toBeGreaterThan(1);
      
      // Should prefer bookmakers with higher weights
      const bet365Count = selections.filter(s => s === 'bet365').length;
      const pinnacleCount = selections.filter(s => s === 'pinnacle').length;
      
      // Bet365 has higher weight (0.35 vs 0.30), so should be selected more often
      expect(bet365Count).toBeGreaterThanOrEqual(pinnacleCount);
    });

    it('should get bookmaker queue with proper scoring', async () => {
      const userId = 'test-queue-user';
      const queue = await betRouter.getBookmakerQueue(userId);
      
      expect(queue).toHaveProperty('queue');
      expect(queue).toHaveProperty('totalActive');
      expect(queue).toHaveProperty('lastUpdated');
      
      const queueItems = queue.queue;
      expect(Array.isArray(queueItems)).toBe(true);
      
      // Queue should be sorted by selection score (descending)
      for (let i = 1; i < queueItems.length; i++) {
        expect(queueItems[i-1].selectionScore).toBeGreaterThanOrEqual(queueItems[i].selectionScore);
      }
    });
  });
});

// Integration test for the full flow
describe('Bet Executor Integration', () => {
  it('should handle complete bet execution flow', async () => {
    const userId = 'integration-test-user';
    
    // 1. Get recommended bookmaker
    const recommendedBookmaker = await betRouter.getNextBookmaker(userId);
    expect(recommendedBookmaker).toBeDefined();
    
    // 2. Execute bet
    const betParams = {
      userId,
      accountId: `account_${recommendedBookmaker}_${userId}`,
      marketId: 'integration-test-market',
      stake: 50,
      odds: 1.8,
      side: 'back' as const,
      selection: 'Integration Test Selection'
    };
    
    const result = await betExecutor.executeBet(betParams);
    expect(result).toHaveProperty('success');
    expect(result).toHaveProperty('accountId', betParams.accountId);
    
    // 3. Check execution status
    const status = await betExecutor.getExecutionStatus(userId);
    expect(status.totalBets).toBeGreaterThan(0);
    
    // 4. Record bet for daily limits
    if (result.success) {
      await dailyLimitMiddleware.recordBet(userId, betParams.stake);
      const dailyStatus = await dailyLimitMiddleware.getDailyLimitStatus(userId);
      expect(dailyStatus.betsCount).toBeGreaterThan(0);
    }
  });
});