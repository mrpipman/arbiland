import { describe, it, expect, beforeEach, afterEach, vi, MockedFunction } from 'vitest';
import { Request, Response, NextFunction } from 'express';
import { CooldownManager, type CooldownConfig } from '../../server/middleware/cooldown';

// Mock Redis client
const mockRedisClient = {
  get: vi.fn(),
  setex: vi.fn(),
  set: vi.fn()
};

// Mock dependencies
vi.mock('../../server/db', () => ({
  getRedisClient: vi.fn(() => Promise.resolve(mockRedisClient))
}));

vi.mock('../../server/analytics-tracker', () => ({
  trackAnalyticsEvent: vi.fn()
}));

// Mock Math.random for predictable jitter testing
const originalRandom = Math.random;
let mockRandom: MockedFunction<typeof Math.random>;

describe('CooldownManager', () => {
  let cooldownManager: CooldownManager;
  let req: Partial<Request>;
  let res: Partial<Response>;
  let next: NextFunction;

  beforeEach(() => {
    // Reset mocks
    vi.clearAllMocks();
    mockRandom = vi.fn();
    Math.random = mockRandom;

    // Create cooldown manager with test config
    cooldownManager = new CooldownManager({
      baseDelayMs: 5 * 60 * 1000, // 5 minutes
      jitterMinMs: -60 * 1000,    // -1 minute
      jitterMaxMs: 5 * 60 * 1000, // +5 minutes
      keyPrefix: 'test_lastBatch'
    });

    // Setup mock request/response
    req = {
      user: { id: 'test-user-123' },
      ip: '192.168.1.1',
      headers: {}
    };

    res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn().mockReturnThis(),
      set: vi.fn().mockReturnThis()
    };

    next = vi.fn();
  });

  afterEach(() => {
    Math.random = originalRandom;
  });

  describe('Jitter Calculation', () => {
    it('should calculate jitter within specified range', async () => {
      // Test minimum jitter (random = 0)
      mockRandom.mockReturnValue(0);
      const result1 = await cooldownManager.checkCooldown('user1');
      expect(result1.allowed).toBe(true);

      // Test maximum jitter (random = 1)
      mockRandom.mockReturnValue(1);
      const result2 = await cooldownManager.checkCooldown('user2');
      expect(result2.allowed).toBe(true);

      // Test middle jitter (random = 0.5)
      mockRandom.mockReturnValue(0.5);
      const result3 = await cooldownManager.checkCooldown('user3');
      expect(result3.allowed).toBe(true);
    });

    it('should respect jitter range constraints', () => {
      const config = {
        baseDelayMs: 300000, // 5 minutes
        jitterMinMs: -60000, // -1 minute
        jitterMaxMs: 300000  // +5 minutes
      };

      const manager = new CooldownManager(config);

      // Test multiple jitter calculations
      for (let i = 0; i < 100; i++) {
        mockRandom.mockReturnValue(Math.random());
        
        // Access private method for testing
        const jitter = (manager as any).calculateJitter();
        
        expect(jitter).toBeGreaterThanOrEqual(config.jitterMinMs);
        expect(jitter).toBeLessThanOrEqual(config.jitterMaxMs);
      }
    });

    it('should ensure effective delay is never negative', () => {
      const config = {
        baseDelayMs: 100000,  // 100 seconds
        jitterMinMs: -200000, // -200 seconds (larger negative than base)
        jitterMaxMs: 100000   // +100 seconds
      };

      const manager = new CooldownManager(config);

      // Test with maximum negative jitter
      mockRandom.mockReturnValue(0); // Will produce minimum jitter
      const effectiveDelay = (manager as any).calculateEffectiveDelay();
      
      expect(effectiveDelay).toBeGreaterThanOrEqual(0);
    });
  });

  describe('Cooldown Logic', () => {
    it('should allow request when no previous batch exists', async () => {
      mockRedisClient.get.mockResolvedValue(null);

      const result = await cooldownManager.checkCooldown('new-user');

      expect(result.allowed).toBe(true);
      expect(result.retryAfterSeconds).toBeUndefined();
      expect(mockRedisClient.get).toHaveBeenCalledWith('test_lastBatch:new-user');
    });

    it('should block request during cooldown period', async () => {
      const now = Date.now();
      const lastBatch = now - 60000; // 1 minute ago
      mockRedisClient.get.mockResolvedValue(lastBatch.toString());
      mockRandom.mockReturnValue(0.5); // Mid-range jitter

      const result = await cooldownManager.checkCooldown('blocked-user');

      expect(result.allowed).toBe(false);
      expect(result.retryAfterSeconds).toBeGreaterThan(0);
      expect(result.effectiveDelay).toBeDefined();
      expect(result.reason).toContain('Cooldown active');
    });

    it('should allow request after cooldown expires', async () => {
      const now = Date.now();
      const lastBatch = now - (10 * 60 * 1000); // 10 minutes ago
      mockRedisClient.get.mockResolvedValue(lastBatch.toString());
      mockRandom.mockReturnValue(0); // Minimum jitter

      const result = await cooldownManager.checkCooldown('expired-user');

      expect(result.allowed).toBe(true);
      expect(result.effectiveDelay).toBeDefined();
    });

    it('should handle Redis errors gracefully', async () => {
      mockRedisClient.get.mockRejectedValue(new Error('Redis connection failed'));

      const result = await cooldownManager.checkCooldown('error-user');

      expect(result.allowed).toBe(true); // Fail open
    });
  });

  describe('Last Batch Updates', () => {
    it('should update last batch timestamp', async () => {
      await cooldownManager.updateLastBatch('update-user');

      expect(mockRedisClient.setex).toHaveBeenCalledWith(
        'test_lastBatch:update-user',
        24 * 60 * 60, // 24 hours TTL
        expect.stringMatching(/^\d+$/) // Timestamp string
      );
    });

    it('should handle update errors gracefully', async () => {
      mockRedisClient.setex.mockRejectedValue(new Error('Redis write failed'));

      // Should not throw
      await expect(cooldownManager.updateLastBatch('error-user')).resolves.toBeUndefined();
    });
  });

  describe('Express Middleware', () => {
    it('should call next() when cooldown allows request', async () => {
      mockRedisClient.get.mockResolvedValue(null);
      
      const middleware = cooldownManager.createMiddleware();
      await middleware(req as Request, res as Response, next);

      expect(next).toHaveBeenCalled();
      expect(res.status).not.toHaveBeenCalled();
    });

    it('should return 429 when cooldown blocks request', async () => {
      const now = Date.now();
      const lastBatch = now - 60000; // 1 minute ago
      mockRedisClient.get.mockResolvedValue(lastBatch.toString());
      mockRandom.mockReturnValue(0.5);

      const middleware = cooldownManager.createMiddleware();
      await middleware(req as Request, res as Response, next);

      expect(res.status).toHaveBeenCalledWith(429);
      expect(res.set).toHaveBeenCalledWith('Retry-After', expect.any(String));
      expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
        error: 'Rate limited by cooldown',
        retryAfter: expect.any(Number),
        effectiveDelay: expect.any(Number)
      }));
      expect(next).not.toHaveBeenCalled();
    });

    it('should add cooldown helpers to request object', async () => {
      mockRedisClient.get.mockResolvedValue(null);
      
      const middleware = cooldownManager.createMiddleware();
      await middleware(req as Request, res as Response, next);

      expect((req as any).cooldown).toBeDefined();
      expect((req as any).cooldown.updateLastBatch).toBeInstanceOf(Function);
      expect((req as any).cooldown.userId).toBe('test-user-123');
    });

    it('should use IP address when user ID not available', async () => {
      req.user = undefined;
      mockRedisClient.get.mockResolvedValue(null);

      const middleware = cooldownManager.createMiddleware();
      await middleware(req as Request, res as Response, next);

      expect(mockRedisClient.get).toHaveBeenCalledWith('test_lastBatch:192.168.1.1');
    });

    it('should use x-user-id header when available', async () => {
      req.user = undefined;
      req.headers!['x-user-id'] = 'header-user-456';
      mockRedisClient.get.mockResolvedValue(null);

      const middleware = cooldownManager.createMiddleware();
      await middleware(req as Request, res as Response, next);

      expect(mockRedisClient.get).toHaveBeenCalledWith('test_lastBatch:header-user-456');
    });

    it('should return 400 when no user identification available', async () => {
      req.user = undefined;
      req.ip = undefined;
      req.headers = {};

      const middleware = cooldownManager.createMiddleware();
      await middleware(req as Request, res as Response, next);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: 'User identification required for cooldown check'
      });
    });
  });

  describe('Edge Cases', () => {
    it('should handle very large timestamps', async () => {
      const largeTimestamp = Number.MAX_SAFE_INTEGER - 1000000;
      mockRedisClient.get.mockResolvedValue(largeTimestamp.toString());

      const result = await cooldownManager.checkCooldown('large-timestamp-user');

      expect(result.allowed).toBe(true); // Should be very old, allow request
    });

    it('should handle invalid timestamp strings', async () => {
      mockRedisClient.get.mockResolvedValue('invalid-timestamp');

      const result = await cooldownManager.checkCooldown('invalid-user');

      // parseInt('invalid-timestamp') returns NaN
      // Should handle gracefully
      expect(result.allowed).toBe(true);
    });

    it('should respect minimum effective delay of 0', () => {
      const config = {
        baseDelayMs: 1000,   // 1 second
        jitterMinMs: -2000,  // -2 seconds (larger negative than base)
        jitterMaxMs: 1000    // +1 second
      };

      const manager = new CooldownManager(config);
      mockRandom.mockReturnValue(0); // Maximum negative jitter

      const effectiveDelay = (manager as any).calculateEffectiveDelay();
      expect(effectiveDelay).toBe(0);
    });
  });

  describe('Analytics Integration', () => {
    it('should send analytics event when cooldown is triggered', async () => {
      const { trackAnalyticsEvent } = await import('../../server/analytics-tracker');
      
      const now = Date.now();
      const lastBatch = now - 60000; // 1 minute ago
      mockRedisClient.get.mockResolvedValue(lastBatch.toString());
      mockRandom.mockReturnValue(0.5);

      const middleware = cooldownManager.createMiddleware();
      await middleware(req as Request, res as Response, next);

      expect(trackAnalyticsEvent).toHaveBeenCalledWith({
        eventType: 'CooldownTriggered',
        userId: 'test-user-123',
        properties: expect.objectContaining({
          reason: expect.stringContaining('Cooldown active'),
          effectiveDelayMs: expect.any(Number),
          effectiveDelaySeconds: expect.any(Number),
          retryAfterSeconds: expect.any(Number),
          baseDelayMs: 5 * 60 * 1000,
          jitterRange: '-60000ms to 300000ms',
          timestamp: expect.any(String)
        })
      });
    });
  });
});

describe('Cooldown Configuration', () => {
  it('should use default configuration when none provided', () => {
    const manager = new CooldownManager();
    const config = (manager as any).config;

    expect(config.baseDelayMs).toBe(5 * 60 * 1000);
    expect(config.jitterMinMs).toBe(-60 * 1000);
    expect(config.jitterMaxMs).toBe(5 * 60 * 1000);
    expect(config.keyPrefix).toBe('lastBatch');
  });

  it('should merge custom configuration with defaults', () => {
    const customConfig = {
      baseDelayMs: 10 * 60 * 1000,
      keyPrefix: 'custom_batch'
    };

    const manager = new CooldownManager(customConfig);
    const config = (manager as any).config;

    expect(config.baseDelayMs).toBe(10 * 60 * 1000);
    expect(config.keyPrefix).toBe('custom_batch');
    expect(config.jitterMinMs).toBe(-60 * 1000); // Default value
    expect(config.jitterMaxMs).toBe(5 * 60 * 1000); // Default value
  });
});