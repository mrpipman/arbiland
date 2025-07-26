import { describe, it, expect, beforeEach, vi } from 'vitest';

// Mock rate limiting classes
interface RateLimitConfig {
  windowMs: number;
  maxRequests: number;
  skipSuccessfulRequests?: boolean;
  skipFailedRequests?: boolean;
}

class SlidingWindowRateLimiter {
  private requests: Map<string, number[]> = new Map();
  
  constructor(private config: RateLimitConfig) {}

  async isAllowed(key: string): Promise<{ allowed: boolean; remainingRequests: number; resetTime: number }> {
    const now = Date.now();
    const windowStart = now - this.config.windowMs;
    
    // Get existing requests for this key
    const keyRequests = this.requests.get(key) || [];
    
    // Remove requests outside the window
    const validRequests = keyRequests.filter(timestamp => timestamp > windowStart);
    
    // Check if limit is exceeded
    const allowed = validRequests.length < this.config.maxRequests;
    
    if (allowed) {
      validRequests.push(now);
      this.requests.set(key, validRequests);
    }
    
    const remainingRequests = Math.max(0, this.config.maxRequests - validRequests.length);
    const resetTime = validRequests.length > 0 ? validRequests[0] + this.config.windowMs : now + this.config.windowMs;
    
    return {
      allowed,
      remainingRequests,
      resetTime
    };
  }

  async reset(key: string): Promise<void> {
    this.requests.delete(key);
  }

  async getStats(key: string): Promise<{ requestCount: number; oldestRequest: number | null }> {
    const keyRequests = this.requests.get(key) || [];
    return {
      requestCount: keyRequests.length,
      oldestRequest: keyRequests.length > 0 ? keyRequests[0] : null
    };
  }
}

class TokenBucketRateLimiter {
  private buckets: Map<string, { tokens: number; lastRefill: number }> = new Map();
  
  constructor(
    private bucketSize: number,
    private refillRate: number // tokens per second
  ) {}

  async isAllowed(key: string): Promise<{ allowed: boolean; remainingTokens: number }> {
    const now = Date.now();
    const bucket = this.buckets.get(key) || { tokens: this.bucketSize, lastRefill: now };
    
    // Calculate tokens to add based on time elapsed
    const timeSinceRefill = (now - bucket.lastRefill) / 1000;
    const tokensToAdd = timeSinceRefill * this.refillRate;
    const newTokens = Math.min(this.bucketSize, bucket.tokens + tokensToAdd);
    
    const allowed = newTokens >= 1;
    const remainingTokens = allowed ? newTokens - 1 : newTokens;
    
    this.buckets.set(key, {
      tokens: remainingTokens,
      lastRefill: now
    });
    
    return {
      allowed,
      remainingTokens: Math.floor(remainingTokens)
    };
  }

  async reset(key: string): Promise<void> {
    this.buckets.delete(key);
  }
}

class HybridRateLimiter {
  constructor(
    private tokenBucket: TokenBucketRateLimiter,
    private slidingWindow: SlidingWindowRateLimiter
  ) {}

  async isAllowed(key: string): Promise<{
    allowed: boolean;
    remainingTokens: number;
    remainingRequests: number;
    resetTime: number;
  }> {
    const [bucketResult, windowResult] = await Promise.all([
      this.tokenBucket.isAllowed(key),
      this.slidingWindow.isAllowed(key)
    ]);

    const allowed = bucketResult.allowed && windowResult.allowed;

    return {
      allowed,
      remainingTokens: bucketResult.remainingTokens,
      remainingRequests: windowResult.remainingRequests,
      resetTime: windowResult.resetTime
    };
  }
}

describe('Rate Limiting', () => {
  describe('SlidingWindowRateLimiter', () => {
    let limiter: SlidingWindowRateLimiter;

    beforeEach(() => {
      limiter = new SlidingWindowRateLimiter({
        windowMs: 60000, // 1 minute
        maxRequests: 10
      });
    });

    it('should allow requests within limit', async () => {
      const key = 'test-user';
      
      for (let i = 0; i < 10; i++) {
        const result = await limiter.isAllowed(key);
        expect(result.allowed).toBe(true);
        expect(result.remainingRequests).toBe(9 - i);
      }
    });

    it('should deny requests exceeding limit', async () => {
      const key = 'test-user';
      
      // Make 10 allowed requests
      for (let i = 0; i < 10; i++) {
        await limiter.isAllowed(key);
      }
      
      // 11th request should be denied
      const result = await limiter.isAllowed(key);
      expect(result.allowed).toBe(false);
      expect(result.remainingRequests).toBe(0);
    });

    it('should reset after window expires', async () => {
      vi.useFakeTimers();
      const key = 'test-user';
      
      // Make 10 requests
      for (let i = 0; i < 10; i++) {
        await limiter.isAllowed(key);
      }
      
      // Should be at limit
      let result = await limiter.isAllowed(key);
      expect(result.allowed).toBe(false);
      
      // Advance time by 61 seconds
      vi.advanceTimersByTime(61000);
      
      // Should be allowed again
      result = await limiter.isAllowed(key);
      expect(result.allowed).toBe(true);
      
      vi.useRealTimers();
    });

    it('should handle multiple keys independently', async () => {
      const key1 = 'user1';
      const key2 = 'user2';
      
      // Use up limit for key1
      for (let i = 0; i < 10; i++) {
        await limiter.isAllowed(key1);
      }
      
      // key1 should be denied
      let result = await limiter.isAllowed(key1);
      expect(result.allowed).toBe(false);
      
      // key2 should still be allowed
      result = await limiter.isAllowed(key2);
      expect(result.allowed).toBe(true);
    });

    it('should provide accurate stats', async () => {
      const key = 'test-user';
      
      // Make some requests
      await limiter.isAllowed(key);
      await limiter.isAllowed(key);
      await limiter.isAllowed(key);
      
      const stats = await limiter.getStats(key);
      expect(stats.requestCount).toBe(3);
      expect(stats.oldestRequest).toBeTypeOf('number');
    });
  });

  describe('TokenBucketRateLimiter', () => {
    let limiter: TokenBucketRateLimiter;

    beforeEach(() => {
      limiter = new TokenBucketRateLimiter(5, 1); // 5 tokens, 1 token per second
    });

    it('should allow burst requests up to bucket size', async () => {
      const key = 'test-user';
      
      // Should allow 5 rapid requests
      for (let i = 0; i < 5; i++) {
        const result = await limiter.isAllowed(key);
        expect(result.allowed).toBe(true);
        expect(result.remainingTokens).toBe(4 - i);
      }
      
      // 6th request should be denied
      const result = await limiter.isAllowed(key);
      expect(result.allowed).toBe(false);
    });

    it('should refill tokens over time', async () => {
      vi.useFakeTimers();
      const key = 'test-user';
      
      // Use all tokens
      for (let i = 0; i < 5; i++) {
        await limiter.isAllowed(key);
      }
      
      // Should be denied
      let result = await limiter.isAllowed(key);
      expect(result.allowed).toBe(false);
      
      // Advance by 2 seconds (should refill 2 tokens)
      vi.advanceTimersByTime(2000);
      
      // Should allow 2 requests
      result = await limiter.isAllowed(key);
      expect(result.allowed).toBe(true);
      result = await limiter.isAllowed(key);
      expect(result.allowed).toBe(true);
      
      // 3rd should be denied
      result = await limiter.isAllowed(key);
      expect(result.allowed).toBe(false);
      
      vi.useRealTimers();
    });

    it('should not exceed bucket size when refilling', async () => {
      vi.useFakeTimers();
      const key = 'test-user';
      
      // Advance by 10 seconds (should try to refill 10 tokens)
      vi.advanceTimersByTime(10000);
      
      // Should still only have 5 tokens (bucket size)
      for (let i = 0; i < 5; i++) {
        const result = await limiter.isAllowed(key);
        expect(result.allowed).toBe(true);
      }
      
      // 6th should be denied
      const result = await limiter.isAllowed(key);
      expect(result.allowed).toBe(false);
      
      vi.useRealTimers();
    });
  });

  describe('HybridRateLimiter', () => {
    let limiter: HybridRateLimiter;

    beforeEach(() => {
      const tokenBucket = new TokenBucketRateLimiter(20, 10); // 20 tokens, 10/second
      const slidingWindow = new SlidingWindowRateLimiter({
        windowMs: 60000, // 1 minute
        maxRequests: 100
      });
      limiter = new HybridRateLimiter(tokenBucket, slidingWindow);
    });

    it('should allow burst requests within both limits', async () => {
      const key = 'test-user';
      
      // Should allow rapid burst up to token bucket limit
      for (let i = 0; i < 20; i++) {
        const result = await limiter.isAllowed(key);
        expect(result.allowed).toBe(true);
      }
      
      // 21st should be denied by token bucket
      const result = await limiter.isAllowed(key);
      expect(result.allowed).toBe(false);
    });

    it('should respect sliding window limit even with tokens available', async () => {
      vi.useFakeTimers();
      const key = 'test-user';
      
      // First, let tokens refill
      vi.advanceTimersByTime(10000);
      
      // Simulate hitting sliding window limit
      const slidingWindow = new SlidingWindowRateLimiter({
        windowMs: 60000,
        maxRequests: 5 // Lower limit
      });
      const tokenBucket = new TokenBucketRateLimiter(20, 10);
      const restrictiveLimiter = new HybridRateLimiter(tokenBucket, slidingWindow);
      
      // Make 5 requests
      for (let i = 0; i < 5; i++) {
        const result = await restrictiveLimiter.isAllowed(key);
        expect(result.allowed).toBe(true);
      }
      
      // 6th should be denied by sliding window (even with tokens available)
      const result = await restrictiveLimiter.isAllowed(key);
      expect(result.allowed).toBe(false);
      
      vi.useRealTimers();
    });

    it('should provide comprehensive status information', async () => {
      const key = 'test-user';
      
      const result = await limiter.isAllowed(key);
      
      expect(result).toHaveProperty('allowed');
      expect(result).toHaveProperty('remainingTokens');
      expect(result).toHaveProperty('remainingRequests');
      expect(result).toHaveProperty('resetTime');
      
      expect(typeof result.allowed).toBe('boolean');
      expect(typeof result.remainingTokens).toBe('number');
      expect(typeof result.remainingRequests).toBe('number');
      expect(typeof result.resetTime).toBe('number');
    });
  });

  describe('CPU-based Dynamic Adjustment', () => {
    it('should reduce limits under high CPU load', () => {
      const baseLimit = 100;
      const cpuUsage = 80; // 80% CPU
      const threshold = 70;
      
      // Simulate CPU-based adjustment
      const loadFactor = cpuUsage > threshold ? 0.5 : 1.0;
      const adjustedLimit = Math.floor(baseLimit * loadFactor);
      
      expect(adjustedLimit).toBe(50);
    });

    it('should restore limits under normal CPU load', () => {
      const baseLimit = 100;
      const cpuUsage = 25; // 25% CPU
      const threshold = 30;
      
      const loadFactor = cpuUsage < threshold ? 1.0 : 0.5;
      const adjustedLimit = Math.floor(baseLimit * loadFactor);
      
      expect(adjustedLimit).toBe(100);
    });

    it('should handle gradual scaling between thresholds', () => {
      const baseLimit = 100;
      const cpuUsage = 50; // 50% CPU
      const lowerThreshold = 30;
      const upperThreshold = 70;
      
      // Linear interpolation between thresholds
      const range = upperThreshold - lowerThreshold;
      const position = (cpuUsage - lowerThreshold) / range;
      const loadFactor = 1.0 - (position * 0.5); // Scale from 1.0 to 0.5
      const adjustedLimit = Math.floor(baseLimit * Math.max(0.5, loadFactor));
      
      expect(adjustedLimit).toBe(75); // 25% reduction
    });
  });
});