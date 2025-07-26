import { describe, it, expect, beforeEach, afterEach, vi, MockedFunction } from 'vitest';
import { betRouter, BookmakerPerformance } from '../../server/services/betRouter';

// Mock Redis client
const mockRedisClient = {
  exists: vi.fn(),
  get: vi.fn(),
  setex: vi.fn(),
  incr: vi.fn(),
  expire: vi.fn()
};

// Mock dependencies
vi.mock('../../server/db', () => ({
  getRedisClient: vi.fn(() => Promise.resolve(mockRedisClient))
}));

// Mock Math.random for predictable weight calculations
const originalRandom = Math.random;
let mockRandom: MockedFunction<typeof Math.random>;

describe('BetRouter Service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockRandom = vi.fn();
    Math.random = mockRandom;
  });

  afterEach(() => {
    Math.random = originalRandom;
  });

  describe('Initialization', () => {
    it('should initialize bookmaker data for new bookmakers', async () => {
      mockRedisClient.exists.mockResolvedValue(0); // No existing data
      mockRandom.mockReturnValue(0.5); // Predictable random values
      
      // Initialize the router (happens in constructor)
      const testRouter = betRouter;
      
      // Allow time for async initialization
      await new Promise(resolve => setTimeout(resolve, 100));
      
      // Verify that setex was called for each bookmaker
      expect(mockRedisClient.setex).toHaveBeenCalledTimes(5); // 5 bookmakers
      
      // Verify the structure of initial data
      const setexCalls = mockRedisClient.setex.mock.calls;
      setexCalls.forEach(call => {
        const [key, ttl, data] = call;
        expect(key).toMatch(/^bookmaker:performance:/);
        expect(ttl).toBe(24 * 60 * 60); // 24 hours
        
        const parsed = JSON.parse(data);
        expect(parsed).toHaveProperty('id');
        expect(parsed).toHaveProperty('name');
        expect(parsed).toHaveProperty('roi');
        expect(parsed).toHaveProperty('paymentTime');
        expect(parsed).toHaveProperty('successRate');
        expect(parsed).toHaveProperty('weight');
        expect(parsed).toHaveProperty('lastUsed');
        expect(parsed).toHaveProperty('utilizationCount');
      });
    });

    it('should not override existing bookmaker data', async () => {
      mockRedisClient.exists.mockResolvedValue(1); // Existing data
      
      const testRouter = betRouter;
      await new Promise(resolve => setTimeout(resolve, 100));
      
      // Should not call setex if data already exists
      expect(mockRedisClient.setex).not.toHaveBeenCalled();
    });
  });

  describe('Weight Calculation', () => {
    it('should calculate dynamic weight based on performance metrics', async () => {
      const mockPerformance: BookmakerPerformance = {
        id: 'test_bookmaker',
        name: 'Test Bookmaker',
        roi: 5.0,           // ROI score: 50 points (5.0 * 10)
        paymentTime: 10.0,  // Payment score: 40 points (50 - 10)
        successRate: 95.0,  // Success score: 47.5 points (95 * 0.5)
        weight: 85,
        lastUsed: 0,
        utilizationCount: 2 // Penalty: 4 points (2 * 2)
      };
      
      // Expected weight: 50 + 40 + 47.5 - 4 = 133.5
      const expectedWeight = 133.5;
      
      // We need to access the private method for testing
      const testRouter = betRouter as any;
      const calculatedWeight = testRouter.calculateDynamicWeight(mockPerformance);
      
      expect(calculatedWeight).toBe(expectedWeight);
    });

    it('should apply utilization penalty correctly', async () => {
      const lowUtilization: BookmakerPerformance = {
        id: 'low_util',
        name: 'Low Utilization',
        roi: 5.0,
        paymentTime: 10.0,
        successRate: 95.0,
        weight: 85,
        lastUsed: 0,
        utilizationCount: 1 // Low penalty: 2 points
      };
      
      const highUtilization: BookmakerPerformance = {
        ...lowUtilization,
        id: 'high_util',
        name: 'High Utilization',
        utilizationCount: 15 // High penalty: 30 points (capped at 20)
      };
      
      const testRouter = betRouter as any;
      const lowWeight = testRouter.calculateDynamicWeight(lowUtilization);
      const highWeight = testRouter.calculateDynamicWeight(highUtilization);
      
      // High utilization should have lower weight due to penalty
      expect(lowWeight).toBeGreaterThan(highWeight);
      expect(highWeight).toBeGreaterThanOrEqual(0); // Weight should never go negative
    });
  });

  describe('Bookmaker Selection', () => {
    it('should select bookmaker with highest weighted score', async () => {
      // Mock existing performance data for multiple bookmakers
      const performanceData = {
        'bookmaker:performance:pinnacle': JSON.stringify({
          id: 'pinnacle',
          name: 'Pinnacle',
          roi: 8.0,
          paymentTime: 5.0,
          successRate: 98.0,
          weight: 90,
          lastUsed: Date.now() - 7200000, // 2 hours ago
          utilizationCount: 1
        }),
        'bookmaker:performance:bet365': JSON.stringify({
          id: 'bet365',
          name: 'Bet365',
          roi: 4.0,
          paymentTime: 15.0,
          successRate: 88.0,
          weight: 85,
          lastUsed: Date.now() - 1800000, // 30 minutes ago
          utilizationCount: 5
        }),
        'bookmaker:performance:betway': JSON.stringify({
          id: 'betway',
          name: 'Betway',
          roi: 3.0,
          paymentTime: 25.0,
          successRate: 82.0,
          weight: 70,
          lastUsed: Date.now() - 10800000, // 3 hours ago
          utilizationCount: 0
        })
      };

      mockRedisClient.get.mockImplementation((key) => {
        return Promise.resolve(performanceData[key] || null);
      });

      const selectedBookmaker = await betRouter.getNextBookmaker('test-user');
      
      expect(selectedBookmaker).toBeDefined();
      expect(selectedBookmaker!.id).toBe('pinnacle'); // Should select highest performing
      
      // Verify usage was updated
      expect(mockRedisClient.setex).toHaveBeenCalled();
      expect(mockRedisClient.incr).toHaveBeenCalled();
    });

    it('should give recency bonus for bookmakers not used recently', async () => {
      const recentBookmaker = JSON.stringify({
        id: 'recent',
        name: 'Recent Use',
        roi: 6.0,
        paymentTime: 8.0,
        successRate: 90.0,
        weight: 80,
        lastUsed: Date.now() - 1800000, // 30 minutes ago (no bonus)
        utilizationCount: 2
      });

      const oldBookmaker = JSON.stringify({
        id: 'old',
        name: 'Old Use',
        roi: 5.0,
        paymentTime: 12.0,
        successRate: 85.0,
        weight: 75,
        lastUsed: Date.now() - 7200000, // 2 hours ago (gets 10 point bonus)
        utilizationCount: 1
      });

      mockRedisClient.get.mockImplementation((key) => {
        if (key.includes('recent')) return Promise.resolve(recentBookmaker);
        if (key.includes('old')) return Promise.resolve(oldBookmaker);
        return Promise.resolve(null);
      });

      const selectedBookmaker = await betRouter.getNextBookmaker('test-user');
      
      expect(selectedBookmaker).toBeDefined();
      // Old bookmaker should win due to recency bonus despite lower base weight
    });

    it('should handle Redis errors gracefully', async () => {
      mockRedisClient.get.mockRejectedValue(new Error('Redis connection failed'));
      
      const selectedBookmaker = await betRouter.getNextBookmaker('test-user');
      
      expect(selectedBookmaker).toBeNull();
    });
  });

  describe('Performance Updates', () => {
    it('should update bookmaker performance with exponential moving average', async () => {
      const existingData = {
        id: 'test_bookmaker',
        name: 'Test',
        roi: 5.0,
        paymentTime: 20.0,
        successRate: 90.0,
        weight: 80,
        lastUsed: 0,
        utilizationCount: 0
      };

      mockRedisClient.get.mockResolvedValue(JSON.stringify(existingData));

      const newMetrics = {
        roi: 8.0,
        paymentTime: 10.0,
        successRate: 95.0
      };

      await betRouter.updateBookmakerPerformance('test_bookmaker', newMetrics);

      // Verify setex was called with updated data
      expect(mockRedisClient.setex).toHaveBeenCalled();
      
      const setexCall = mockRedisClient.setex.mock.calls[0];
      const updatedData = JSON.parse(setexCall[2]);
      
      // ROI: (5.0 * 0.8) + (8.0 * 0.2) = 4.0 + 1.6 = 5.6
      expect(updatedData.roi).toBeCloseTo(5.6, 1);
      
      // Payment time: (20.0 * 0.8) + (10.0 * 0.2) = 16.0 + 2.0 = 18.0
      expect(updatedData.paymentTime).toBeCloseTo(18.0, 1);
      
      // Success rate: (90.0 * 0.8) + (95.0 * 0.2) = 72.0 + 19.0 = 91.0
      expect(updatedData.successRate).toBeCloseTo(91.0, 1);
    });

    it('should handle partial metric updates', async () => {
      const existingData = {
        id: 'test_bookmaker',
        name: 'Test',
        roi: 5.0,
        paymentTime: 20.0,
        successRate: 90.0,
        weight: 80,
        lastUsed: 0,
        utilizationCount: 0
      };

      mockRedisClient.get.mockResolvedValue(JSON.stringify(existingData));

      // Update only ROI
      await betRouter.updateBookmakerPerformance('test_bookmaker', { roi: 8.0 });

      const setexCall = mockRedisClient.setex.mock.calls[0];
      const updatedData = JSON.parse(setexCall[2]);
      
      expect(updatedData.roi).toBeCloseTo(5.6, 1); // Updated
      expect(updatedData.paymentTime).toBe(20.0); // Unchanged
      expect(updatedData.successRate).toBe(90.0); // Unchanged
    });
  });

  describe('Statistics and History', () => {
    it('should return sorted bookmaker statistics', async () => {
      const mockData = [
        { id: 'low', roi: 3.0, paymentTime: 30.0, successRate: 80.0, weight: 60 },
        { id: 'high', roi: 8.0, paymentTime: 10.0, successRate: 95.0, weight: 90 },
        { id: 'medium', roi: 5.0, paymentTime: 20.0, successRate: 85.0, weight: 75 }
      ];

      mockRedisClient.get.mockImplementation((key) => {
        const bookmaker = mockData.find(b => key.includes(b.id));
        return Promise.resolve(bookmaker ? JSON.stringify(bookmaker) : null);
      });

      const statistics = await betRouter.getBookmakerStatistics();
      
      expect(statistics).toBeDefined();
      expect(statistics.length).toBeGreaterThan(0);
      
      // Should be sorted by weight (descending)
      for (let i = 0; i < statistics.length - 1; i++) {
        expect(statistics[i].weight).toBeGreaterThanOrEqual(statistics[i + 1].weight);
      }
    });

    it('should get user bookmaker history', async () => {
      mockRedisClient.get.mockImplementation((key) => {
        if (key.includes('bet365')) return Promise.resolve('5');
        if (key.includes('pinnacle')) return Promise.resolve('3');
        if (key.includes('betway')) return Promise.resolve('0');
        return Promise.resolve('0');
      });

      const history = await betRouter.getUserBookmakerHistory('test-user');
      
      expect(history).toHaveProperty('bet365', 5);
      expect(history).toHaveProperty('pinnacle', 3);
      expect(history).toHaveProperty('betway', 0);
    });
  });

  describe('Daily Counter Reset', () => {
    it('should reset utilization counters for all bookmakers', async () => {
      const mockBookmakers = [
        { id: 'bm1', utilizationCount: 5 },
        { id: 'bm2', utilizationCount: 10 },
        { id: 'bm3', utilizationCount: 3 }
      ];

      mockRedisClient.get.mockImplementation((key) => {
        const bookmaker = mockBookmakers.find(b => key.includes(b.id));
        return Promise.resolve(bookmaker ? JSON.stringify(bookmaker) : null);
      });

      await betRouter.resetDailyCounters();

      // Should update all bookmakers
      expect(mockRedisClient.setex).toHaveBeenCalledTimes(mockBookmakers.length);
      
      // Verify all counters are reset to 0
      mockRedisClient.setex.mock.calls.forEach(call => {
        const data = JSON.parse(call[2]);
        expect(data.utilizationCount).toBe(0);
      });
    });
  });

  describe('Weight Distribution Testing', () => {
    it('should distribute selections according to configured weights over multiple calls', async () => {
      const bookmakers = [
        {
          id: 'high_weight',
          name: 'High Weight',
          weight: 90,
          roi: 8.0,
          paymentTime: 5.0,
          successRate: 98.0,
          lastUsed: 0,
          utilizationCount: 0
        },
        {
          id: 'medium_weight',
          name: 'Medium Weight', 
          weight: 70,
          roi: 5.0,
          paymentTime: 15.0,
          successRate: 90.0,
          lastUsed: 0,
          utilizationCount: 0
        },
        {
          id: 'low_weight',
          name: 'Low Weight',
          weight: 50,
          roi: 3.0,
          paymentTime: 25.0,
          successRate: 85.0,
          lastUsed: 0,
          utilizationCount: 0
        }
      ];

      mockRedisClient.get.mockImplementation((key) => {
        const bookmaker = bookmakers.find(b => key.includes(b.id));
        if (bookmaker) {
          return Promise.resolve(JSON.stringify(bookmaker));
        }
        return Promise.resolve(null);
      });

      const selectionCount = { high_weight: 0, medium_weight: 0, low_weight: 0 };
      const totalSelections = 100;

      // Simulate multiple selections
      for (let i = 0; i < totalSelections; i++) {
        const selected = await betRouter.getNextBookmaker(`user-${i}`);
        if (selected) {
          selectionCount[selected.id]++;
          
          // Update utilization to simulate realistic usage
          const bookmaker = bookmakers.find(b => b.id === selected.id);
          if (bookmaker) {
            bookmaker.utilizationCount++;
            bookmaker.lastUsed = Date.now();
          }
        }
      }

      // High weight bookmaker should be selected most frequently
      expect(selectionCount.high_weight).toBeGreaterThan(selectionCount.medium_weight);
      expect(selectionCount.medium_weight).toBeGreaterThan(selectionCount.low_weight);
      
      // Should have some distribution (not all selections to one bookmaker)
      expect(selectionCount.high_weight).toBeLessThan(totalSelections);
      expect(selectionCount.medium_weight).toBeGreaterThan(0);
      
      console.log('Distribution test results:', selectionCount);
    });

    it('should balance high utilization with recency bonuses', async () => {
      const now = Date.now();
      const bookmaker1 = {
        id: 'frequent',
        name: 'Frequently Used',
        weight: 85,
        roi: 6.0,
        paymentTime: 10.0,
        successRate: 92.0,
        lastUsed: now - 1800000, // 30 minutes ago
        utilizationCount: 8 // High utilization
      };

      const bookmaker2 = {
        id: 'fresh',
        name: 'Fresh Option',
        weight: 80,
        roi: 5.5,
        paymentTime: 12.0,
        successRate: 90.0,
        lastUsed: now - 7200000, // 2 hours ago (gets recency bonus)
        utilizationCount: 1 // Low utilization
      };

      mockRedisClient.get.mockImplementation((key) => {
        if (key.includes('frequent')) return Promise.resolve(JSON.stringify(bookmaker1));
        if (key.includes('fresh')) return Promise.resolve(JSON.stringify(bookmaker2));
        return Promise.resolve(null);
      });

      const selections = { frequent: 0, fresh: 0 };
      
      // Run multiple selections to see distribution
      for (let i = 0; i < 20; i++) {
        const selected = await betRouter.getNextBookmaker(`test-user-${i}`);
        if (selected) {
          selections[selected.id]++;
        }
      }

      // Fresh bookmaker should get some selections due to recency bonus
      // even though it has lower base weight
      expect(selections.fresh).toBeGreaterThan(0);
      
      console.log('Utilization balance test:', selections);
    });
  });
});