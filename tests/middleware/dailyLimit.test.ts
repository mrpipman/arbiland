import { describe, it, expect, beforeEach, afterEach, vi, MockedFunction } from 'vitest';
import type { Request, Response, NextFunction } from 'express';
import { DailyLimitManager, type UserBettingStats, type DailyLimitConfig } from '../../server/middleware/dailyLimit';

// Mock Redis client
const mockRedisClient = {
  get: vi.fn(),
  setex: vi.fn(),
  exists: vi.fn(),
  del: vi.fn()
};

// Mock analytics tracker
const mockTrackAnalyticsEvent = vi.fn();

// Mock dependencies
vi.mock('../../server/db', () => ({
  getRedisClient: vi.fn(() => Promise.resolve(mockRedisClient))
}));

vi.mock('../../server/analytics-tracker', () => ({
  trackAnalyticsEvent: mockTrackAnalyticsEvent
}));

describe('DailyLimitManager', () => {
  let manager: DailyLimitManager;
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;
  let mockNext: NextFunction;

  beforeEach(() => {
    vi.clearAllMocks();
    manager = new DailyLimitManager();
    
    mockRequest = {
      user: { id: 'test-user-123' },
      headers: {},
      ip: '127.0.0.1'
    };
    
    mockResponse = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn().mockReturnThis(),
      set: vi.fn().mockReturnThis()
    };
    
    mockNext = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('Dynamic Limit Calculation', () => {
    it('should calculate correct limit for various bet sizes', () => {
      const testCases = [
        { avgBetSize: 10, expected: 50 },   // floor(1000/10) = 100, capped at maxLimit 50
        { avgBetSize: 20, expected: 50 },   // floor(1000/20) = 50
        { avgBetSize: 25, expected: 40 },   // floor(1000/25) = 40
        { avgBetSize: 50, expected: 20 },   // floor(1000/50) = 20, at minLimit
        { avgBetSize: 100, expected: 20 },  // floor(1000/100) = 10, bumped to minLimit 20
        { avgBetSize: 0, expected: 20 },    // Invalid bet size, return minLimit
      ];

      testCases.forEach(({ avgBetSize, expected }) => {
        const result = (manager as any).calculateDynamicLimit(avgBetSize);
        expect(result).toBe(expected);
      });
    });

    it('should use custom configuration parameters', () => {
      const customConfig: Partial<DailyLimitConfig> = {
        minDailyLimit: 10,
        maxDailyLimit: 100,
        baseBankroll: 2000
      };
      
      const customManager = new DailyLimitManager(customConfig);
      
      // With avgBetSize = 25: floor(2000/25) = 80
      const result = (customManager as any).calculateDynamicLimit(25);
      expect(result).toBe(80);
    });
  });

  describe('User Statistics Management', () => {
    it('should initialize default stats for new user', async () => {
      mockRedisClient.get.mockResolvedValue(null);
      mockRedisClient.setex.mockResolvedValue('OK');

      const stats = await (manager as any).getUserStats('new-user');

      expect(stats).toEqual({
        betsCount: 0,
        avgBetSize: 50,
        totalWagered: 0,
        lastBetTime: 0,
        dailyReset: expect.any(Number)
      });

      expect(mockRedisClient.setex).toHaveBeenCalledWith(
        'user:new-user:betting_stats',
        48 * 60 * 60,
        JSON.stringify(stats)
      );
    });

    it('should retrieve existing user stats', async () => {
      const existingStats: UserBettingStats = {
        betsCount: 15,
        avgBetSize: 75,
        totalWagered: 1125,
        lastBetTime: Date.now() - 3600000,
        dailyReset: Date.now() - 3600000
      };

      mockRedisClient.get.mockResolvedValue(JSON.stringify(existingStats));

      const stats = await (manager as any).getUserStats('existing-user');

      expect(stats).toEqual(existingStats);
      expect(mockRedisClient.get).toHaveBeenCalledWith('user:existing-user:betting_stats');
    });

    it('should handle Redis errors gracefully', async () => {
      mockRedisClient.get.mockRejectedValue(new Error('Redis connection failed'));

      const stats = await (manager as any).getUserStats('error-user');

      // Should return default stats on error
      expect(stats.betsCount).toBe(0);
      expect(stats.avgBetSize).toBe(50);
    });
  });

  describe('Average Bet Size Calculation', () => {
    it('should calculate exponential moving average correctly', () => {
      const testCases = [
        { currentAvg: 0, newBetSize: 100, betCount: 1, expected: 100 },     // First bet
        { currentAvg: 50, newBetSize: 100, betCount: 2, expected: 75 },     // Second bet
        { currentAvg: 60, newBetSize: 40, betCount: 10, expected: 56 },     // Multiple bets
        { currentAvg: 80, newBetSize: 20, betCount: 20, expected: 74.29 },  // Many bets
      ];

      testCases.forEach(({ currentAvg, newBetSize, betCount, expected }) => {
        const result = (manager as any).updateAverageBetSize(currentAvg, newBetSize, betCount);
        expect(result).toBeCloseTo(expected, 1);
      });
    });

    it('should give more weight to recent bets', () => {
      // With fewer bets, the alpha should be higher (more weight to new bet)
      const lowCountResult = (manager as any).updateAverageBetSize(50, 100, 2);
      const highCountResult = (manager as any).updateAverageBetSize(50, 100, 20);

      // New bet should have more impact with fewer total bets
      expect(lowCountResult).toBeGreaterThan(highCountResult);
    });
  });

  describe('Daily Reset Logic', () => {
    it('should detect when daily reset is needed', () => {
      const now = Date.now();
      const yesterday = now - 24 * 60 * 60 * 1000;

      const oldStats: UserBettingStats = {
        betsCount: 10,
        avgBetSize: 50,
        totalWagered: 500,
        lastBetTime: yesterday,
        dailyReset: yesterday
      };

      const shouldReset = (manager as any).shouldResetDaily(oldStats);
      expect(shouldReset).toBe(true);
    });

    it('should not reset if already reset today', () => {
      const todayMidnight = new Date();
      todayMidnight.setHours(0, 0, 0, 0);

      const todayStats: UserBettingStats = {
        betsCount: 5,
        avgBetSize: 60,
        totalWagered: 300,
        lastBetTime: Date.now(),
        dailyReset: todayMidnight.getTime()
      };

      const shouldReset = (manager as any).shouldResetDaily(todayStats);
      expect(shouldReset).toBe(false);
    });

    it('should reset daily stats correctly', async () => {
      mockRedisClient.setex.mockResolvedValue('OK');

      const oldStats: UserBettingStats = {
        betsCount: 25,
        avgBetSize: 75,
        totalWagered: 1875,
        lastBetTime: Date.now() - 86400000,
        dailyReset: Date.now() - 86400000
      };

      const resetStats = await (manager as any).resetDailyStats('test-user', oldStats);

      expect(resetStats.betsCount).toBe(0);
      expect(resetStats.avgBetSize).toBe(75); // Should preserve avgBetSize
      expect(resetStats.totalWagered).toBe(1875); // Should preserve totalWagered
      expect(resetStats.dailyReset).toBeGreaterThan(oldStats.dailyReset);
    });
  });

  describe('Daily Limit Checking', () => {
    it('should allow bets when under limit', async () => {
      const stats: UserBettingStats = {
        betsCount: 15,
        avgBetSize: 50,
        totalWagered: 750,
        lastBetTime: Date.now(),
        dailyReset: Date.now()
      };

      mockRedisClient.get.mockResolvedValue(JSON.stringify(stats));

      const result = await manager.checkDailyLimit('test-user');

      expect(result.allowed).toBe(true);
      expect(result.currentCount).toBe(15);
      expect(result.dailyLimit).toBe(20); // floor(1000/50) = 20
      expect(result.remaining).toBe(5);
      expect(result.warning).toBeUndefined();
    });

    it('should show warning when approaching limit', async () => {
      const stats: UserBettingStats = {
        betsCount: 18,
        avgBetSize: 50,
        totalWagered: 900,
        lastBetTime: Date.now(),
        dailyReset: Date.now()
      };

      mockRedisClient.get.mockResolvedValue(JSON.stringify(stats));

      const result = await manager.checkDailyLimit('test-user');

      expect(result.allowed).toBe(true);
      expect(result.remaining).toBe(2);
      expect(result.warning).toContain('Approaching daily limit');
      expect(mockTrackAnalyticsEvent).toHaveBeenCalledWith({
        eventType: 'ApproachingDailyLimit',
        userId: 'test-user',
        properties: expect.objectContaining({
          remaining: 2,
          dailyLimit: 20,
          warningThreshold: 10
        })
      });
    });

    it('should trigger soft stop when limit exceeded', async () => {
      const customManager = new DailyLimitManager({ softStopAfterLimit: true });
      
      const stats: UserBettingStats = {
        betsCount: 20,
        avgBetSize: 50,
        totalWagered: 1000,
        lastBetTime: Date.now(),
        dailyReset: Date.now()
      };

      mockRedisClient.get.mockResolvedValue(JSON.stringify(stats));

      const result = await customManager.checkDailyLimit('test-user');

      expect(result.allowed).toBe(false);
      expect(result.softStop).toBe(true);
      expect(result.recommendation).toContain('Hai raggiunto il limite giornaliero');
      expect(mockTrackAnalyticsEvent).toHaveBeenCalledWith({
        eventType: 'DailyLimitSoftStop',
        userId: 'test-user',
        properties: expect.objectContaining({
          dailyLimit: 20,
          currentCount: 20,
          overLimit: 0
        })
      });
    });

    it('should trigger hard limit when soft stop disabled', async () => {
      const customManager = new DailyLimitManager({ softStopAfterLimit: false });
      
      const stats: UserBettingStats = {
        betsCount: 25,
        avgBetSize: 40,
        totalWagered: 1000,
        lastBetTime: Date.now(),
        dailyReset: Date.now()
      };

      mockRedisClient.get.mockResolvedValue(JSON.stringify(stats));

      const result = await customManager.checkDailyLimit('test-user');

      expect(result.allowed).toBe(false);
      expect(result.softStop).toBeUndefined();
      expect(result.recommendation).toBeUndefined();
    });
  });

  describe('Bet Recording', () => {
    it('should record bet and update statistics', async () => {
      const initialStats: UserBettingStats = {
        betsCount: 5,
        avgBetSize: 40,
        totalWagered: 200,
        lastBetTime: Date.now() - 3600000,
        dailyReset: Date.now()
      };

      mockRedisClient.get.mockResolvedValue(JSON.stringify(initialStats));
      mockRedisClient.setex.mockResolvedValue('OK');

      await manager.recordBet('test-user', 60);

      expect(mockRedisClient.setex).toHaveBeenCalled();
      
      const setexCall = mockRedisClient.setex.mock.calls[0];
      const updatedStats = JSON.parse(setexCall[2]);
      
      expect(updatedStats.betsCount).toBe(6);
      expect(updatedStats.totalWagered).toBe(260);
      expect(updatedStats.avgBetSize).toBeCloseTo(43.33, 1); // Updated average
      expect(updatedStats.lastBetTime).toBeGreaterThan(initialStats.lastBetTime);
    });

    it('should reset daily stats before recording if needed', async () => {
      const oldStats: UserBettingStats = {
        betsCount: 15,
        avgBetSize: 50,
        totalWagered: 750,
        lastBetTime: Date.now() - 86400000, // Yesterday
        dailyReset: Date.now() - 86400000  // Yesterday
      };

      mockRedisClient.get.mockResolvedValue(JSON.stringify(oldStats));
      mockRedisClient.setex.mockResolvedValue('OK');

      await manager.recordBet('test-user', 30);

      // Should be called twice: once for reset, once for bet recording
      expect(mockRedisClient.setex).toHaveBeenCalledTimes(2);
      
      const finalCall = mockRedisClient.setex.mock.calls[1];
      const finalStats = JSON.parse(finalCall[2]);
      
      expect(finalStats.betsCount).toBe(1); // Reset to 0, then incremented to 1
    });
  });

  describe('Express Middleware', () => {
    it('should allow request when under limit', async () => {
      const stats: UserBettingStats = {
        betsCount: 10,
        avgBetSize: 50,
        totalWagered: 500,
        lastBetTime: Date.now(),
        dailyReset: Date.now()
      };

      mockRedisClient.get.mockResolvedValue(JSON.stringify(stats));

      const middleware = manager.createMiddleware();
      await middleware(mockRequest as Request, mockResponse as Response, mockNext);

      expect(mockNext).toHaveBeenCalled();
      expect(mockResponse.status).not.toHaveBeenCalled();
      expect((mockRequest as any).dailyLimit).toBeDefined();
    });

    it('should set warning header when approaching limit', async () => {
      const stats: UserBettingStats = {
        betsCount: 18,
        avgBetSize: 50,
        totalWagered: 900,
        lastBetTime: Date.now(),
        dailyReset: Date.now()
      };

      mockRedisClient.get.mockResolvedValue(JSON.stringify(stats));

      const middleware = manager.createMiddleware();
      await middleware(mockRequest as Request, mockResponse as Response, mockNext);

      expect(mockResponse.set).toHaveBeenCalledWith(
        'X-Daily-Limit-Warning',
        expect.stringContaining('Approaching daily limit')
      );
      expect(mockNext).toHaveBeenCalled();
    });

    it('should return soft stop response when limit exceeded', async () => {
      const stats: UserBettingStats = {
        betsCount: 20,
        avgBetSize: 50,
        totalWagered: 1000,
        lastBetTime: Date.now(),
        dailyReset: Date.now()
      };

      mockRedisClient.get.mockResolvedValue(JSON.stringify(stats));

      const middleware = manager.createMiddleware();
      await middleware(mockRequest as Request, mockResponse as Response, mockNext);

      expect(mockResponse.status).toHaveBeenCalledWith(200);
      expect(mockResponse.json).toHaveBeenCalledWith({
        softStop: true,
        message: expect.stringContaining('Hai raggiunto il limite giornaliero'),
        dailyLimit: 20,
        currentCount: 20,
        resetTime: expect.any(String)
      });
      expect(mockNext).not.toHaveBeenCalled();
    });

    it('should handle missing user identification', async () => {
      mockRequest.user = undefined;
      mockRequest.headers = {};
      mockRequest.ip = undefined;

      const middleware = manager.createMiddleware();
      await middleware(mockRequest as Request, mockResponse as Response, mockNext);

      expect(mockResponse.status).toHaveBeenCalledWith(400);
      expect(mockResponse.json).toHaveBeenCalledWith({
        error: 'User identification required for daily limit check'
      });
      expect(mockNext).not.toHaveBeenCalled();
    });

    it('should gracefully handle Redis errors in middleware', async () => {
      mockRedisClient.get.mockRejectedValue(new Error('Redis connection failed'));

      const middleware = manager.createMiddleware();
      await middleware(mockRequest as Request, mockResponse as Response, mockNext);

      // Should allow request to proceed on error
      expect(mockNext).toHaveBeenCalled();
      expect(mockResponse.status).not.toHaveBeenCalled();
    });
  });

  describe('Variable Bet Size Scenarios', () => {
    it('should adapt limit based on increasing bet sizes', async () => {
      let stats: UserBettingStats = {
        betsCount: 0,
        avgBetSize: 20, // Small bets initially
        totalWagered: 0,
        lastBetTime: 0,
        dailyReset: Date.now()
      };

      mockRedisClient.get.mockResolvedValue(JSON.stringify(stats));
      
      // Initial limit with small bets: floor(1000/20) = 50
      let result = await manager.checkDailyLimit('test-user');
      expect(result.dailyLimit).toBe(50);

      // Simulate user making larger bets, increasing average
      stats.avgBetSize = 100; // Larger bets
      mockRedisClient.get.mockResolvedValue(JSON.stringify(stats));
      
      // New limit with larger bets: floor(1000/100) = 10, bumped to minLimit 20
      result = await manager.checkDailyLimit('test-user');
      expect(result.dailyLimit).toBe(20);
    });

    it('should handle extreme bet size variations', async () => {
      const testCases = [
        { avgBetSize: 1, expectedLimit: 50 },    // Very small bets, capped at max
        { avgBetSize: 5, expectedLimit: 50 },    // Small bets, capped at max
        { avgBetSize: 20, expectedLimit: 50 },   // floor(1000/20) = 50
        { avgBetSize: 33.33, expectedLimit: 30 }, // floor(1000/33.33) ≈ 30
        { avgBetSize: 50, expectedLimit: 20 },   // floor(1000/50) = 20, at min limit
        { avgBetSize: 500, expectedLimit: 20 },  // Very large bets, at min limit
        { avgBetSize: 1000, expectedLimit: 20 }  // Extreme bets, at min limit
      ];

      for (const { avgBetSize, expectedLimit } of testCases) {
        const stats: UserBettingStats = {
          betsCount: 5,
          avgBetSize,
          totalWagered: avgBetSize * 5,
          lastBetTime: Date.now(),
          dailyReset: Date.now()
        };

        mockRedisClient.get.mockResolvedValue(JSON.stringify(stats));
        
        const result = await manager.checkDailyLimit('test-user');
        expect(result.dailyLimit).toBe(expectedLimit);
      }
    });

    it('should track bet size progression realistically', async () => {
      // Simulate a progression of bet sizes throughout the day
      const betProgression = [
        { betSize: 10, expectedAvg: 10 },
        { betSize: 20, expectedAvg: 16.67 },
        { betSize: 50, expectedAvg: 30 },
        { betSize: 100, expectedAvg: 51.43 },
        { betSize: 25, expectedAvg: 46.14 }
      ];

      let stats: UserBettingStats = {
        betsCount: 0,
        avgBetSize: 50,
        totalWagered: 0,
        lastBetTime: 0,
        dailyReset: Date.now()
      };

      mockRedisClient.get.mockImplementation(() => Promise.resolve(JSON.stringify(stats)));
      mockRedisClient.setex.mockImplementation((key, ttl, data) => {
        stats = JSON.parse(data);
        return Promise.resolve('OK');
      });

      for (let i = 0; i < betProgression.length; i++) {
        const { betSize, expectedAvg } = betProgression[i];
        
        await manager.recordBet('test-user', betSize);
        
        expect(stats.betsCount).toBe(i + 1);
        expect(stats.avgBetSize).toBeCloseTo(expectedAvg, 1);
      }
    });
  });

  describe('User Daily Statistics', () => {
    it('should return comprehensive daily statistics', async () => {
      const stats: UserBettingStats = {
        betsCount: 15,
        avgBetSize: 60,
        totalWagered: 900,
        lastBetTime: Date.now() - 3600000,
        dailyReset: Date.now()
      };

      mockRedisClient.get.mockResolvedValue(JSON.stringify(stats));

      const result = await manager.getUserDailyStats('test-user');

      expect(result.stats).toEqual(stats);
      expect(result.dailyLimit).toBe(16); // floor(1000/60) = 16, but min is 20, so 20
      expect(result.remaining).toBe(1); // 16 - 15 = 1
      expect(result.resetTime).toContain('T00:00:00.000Z'); // Tomorrow midnight
    });

    it('should handle stats retrieval errors', async () => {
      mockRedisClient.get.mockRejectedValue(new Error('Redis error'));

      await expect(manager.getUserDailyStats('test-user')).rejects.toThrow('Redis error');
    });
  });
});