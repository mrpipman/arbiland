/**
 * Unit Tests for ML gRPC Client
 * Tests Circuit Breaker, Cache, and Fallback functionality
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { MLGrpcClient, type OddsHistoryEntry } from '../server/ml-client';

// Mock grpc module
vi.mock('@grpc/grpc-js', () => ({
  loadPackageDefinition: vi.fn(() => ({
    ml: {
      Predictor: vi.fn()
    }
  })),
  credentials: {
    createInsecure: vi.fn()
  }
}));

// Mock proto-loader
vi.mock('@grpc/proto-loader', () => ({
  loadSync: vi.fn(() => ({}))
}));

// Mock CircuitBreaker
vi.mock('opossum', () => {
  return {
    default: vi.fn().mockImplementation((fn, options) => ({
      fire: vi.fn().mockImplementation((...args) => fn(...args)),
      state: 'CLOSED',
      stats: {
        failures: 0,
        successes: 0,
        rejections: 0
      },
      options,
      on: vi.fn()
    }))
  };
});

describe('MLGrpcClient', () => {
  let client: MLGrpcClient;
  let mockOddsHistory: OddsHistoryEntry[];

  beforeEach(() => {
    vi.clearAllMocks();
    
    mockOddsHistory = [
      { bookmaker: 'bet365', odd: 2.1, timestamp: 1642680000 },
      { bookmaker: 'pinnacle', odd: 2.0, timestamp: 1642683600 },
      { bookmaker: 'william_hill', odd: 2.05, timestamp: 1642687200 }
    ];
    
    client = new MLGrpcClient('localhost:50052', 200);
  });

  afterEach(() => {
    if (client) {
      client.close();
    }
  });

  describe('Constructor and Initialization', () => {
    it('should initialize with correct defaults', () => {
      const status = client.getStatus();
      
      expect(status.host).toBe('localhost:50052');
      expect(status.timeout).toBe(200);
      expect(status.circuitBreaker.state).toBe('CLOSED');
      expect(status.cache.size).toBe(0);
      expect(status.cache.maxAge).toBe(60000);
    });

    it('should initialize circuit breaker with correct options', () => {
      const stats = client.getCircuitBreakerStats();
      
      expect(stats.options.timeout).toBe(200);
      expect(stats.options.errorThresholdPercentage).toBe(50);
      expect(stats.options.resetTimeout).toBe(30000);
      expect(stats.options.volumeThreshold).toBe(10);
    });
  });

  describe('Cache Functionality', () => {
    it('should cache successful predictions', async () => {
      // Mock successful gRPC response
      const mockClient = {
        PredictTrueProbability: vi.fn((req, opts, callback) => {
          callback(null, { probabilities: [0.4, 0.3, 0.3] });
        })
      };
      
      // Replace client internals for testing
      (client as any).client = mockClient;
      (client as any).connected = true;

      // First call
      const result1 = await client.predictTrueProbability(mockOddsHistory);
      expect(result1.success).toBe(true);
      expect(result1.probabilities).toEqual([0.4, 0.3, 0.3]);

      // Second call should use cache
      const result2 = await client.predictTrueProbability(mockOddsHistory);
      expect(result2.success).toBe(true);
      expect(result2.probabilities).toEqual([0.4, 0.3, 0.3]);

      // Verify only one gRPC call was made
      expect(mockClient.PredictTrueProbability).toHaveBeenCalledTimes(1);
      expect(client.getStatus().cache.size).toBe(1);
    });

    it('should clear cache manually', async () => {
      // Add something to cache first
      const mockClient = {
        PredictTrueProbability: vi.fn((req, opts, callback) => {
          callback(null, { probabilities: [0.4, 0.3, 0.3] });
        })
      };
      
      (client as any).client = mockClient;
      (client as any).connected = true;

      await client.predictTrueProbability(mockOddsHistory);
      expect(client.getStatus().cache.size).toBe(1);

      client.clearCache();
      expect(client.getStatus().cache.size).toBe(0);
    });

    it('should expire cache after TTL', async () => {
      const mockClient = {
        PredictTrueProbability: vi.fn((req, opts, callback) => {
          callback(null, { probabilities: [0.4, 0.3, 0.3] });
        })
      };
      
      (client as any).client = mockClient;
      (client as any).connected = true;

      // Mock Date.now to simulate time passing
      const originalNow = Date.now;
      let currentTime = 1000000000;
      Date.now = vi.fn(() => currentTime);

      // First call
      await client.predictTrueProbability(mockOddsHistory);
      expect(client.getStatus().cache.size).toBe(1);

      // Advance time beyond TTL
      currentTime += 61000; // 61 seconds

      // Second call should not use cache (expired)
      await client.predictTrueProbability(mockOddsHistory);
      expect(mockClient.PredictTrueProbability).toHaveBeenCalledTimes(2);

      // Restore Date.now
      Date.now = originalNow;
    });
  });

  describe('Fallback Functionality', () => {
    it('should use fallback on gRPC connection failure', async () => {
      // Simulate disconnected state
      (client as any).connected = false;

      const result = await client.predictTrueProbability(mockOddsHistory);
      
      expect(result.success).toBe(true);
      expect(result.probabilities).toHaveLength(3);
      expect(result.error).toContain('fallback');
      
      // Probabilities should sum to approximately 1
      const sum = result.probabilities.reduce((a, b) => a + b, 0);
      expect(sum).toBeCloseTo(1, 2);
    });

    it('should use fallback classification on gRPC failure', async () => {
      (client as any).connected = false;

      const result = await client.classifyValueBet(mockOddsHistory);
      
      expect(result.success).toBe(true);
      expect(result.isValueBet).toHaveLength(mockOddsHistory.length);
      expect(result.error).toContain('fallback');
    });

    it('should classify value bets based on odds threshold', async () => {
      (client as any).connected = false;

      const highOddsHistory = [
        { bookmaker: 'bet365', odd: 3.0, timestamp: 1642680000 },
        { bookmaker: 'pinnacle', odd: 2.0, timestamp: 1642683600 }
      ];

      const result = await client.classifyValueBet(highOddsHistory);
      
      expect(result.success).toBe(true);
      expect(result.isValueBet[0]).toBe(true); // 3.0 > 2.5 threshold
      expect(result.isValueBet[1]).toBe(false); // 2.0 < 2.5 threshold
    });
  });

  describe('Error Handling', () => {
    it('should handle gRPC timeout errors gracefully', async () => {
      const mockClient = {
        PredictTrueProbability: vi.fn((req, opts, callback) => {
          // Simulate timeout error
          const timeoutError = new Error('DEADLINE_EXCEEDED');
          (timeoutError as any).code = 4; // grpc status code for DEADLINE_EXCEEDED
          callback(timeoutError, null);
        })
      };
      
      (client as any).client = mockClient;
      (client as any).connected = true;

      const result = await client.predictTrueProbability(mockOddsHistory);
      
      expect(result.success).toBe(true); // Should succeed with fallback
      expect(result.error).toContain('fallback');
      expect(result.probabilities).toHaveLength(3);
    });

    it('should handle malformed odds data', async () => {
      const invalidOddsHistory = [
        { bookmaker: '', odd: -1, timestamp: 0 }
      ];

      const result = await client.predictTrueProbability(invalidOddsHistory);
      
      expect(result.success).toBe(true); // Fallback should handle it
      expect(result.probabilities).toHaveLength(3);
    });
  });

  describe('Status and Monitoring', () => {
    it('should provide comprehensive status information', () => {
      const status = client.getStatus();
      
      expect(status).toHaveProperty('connected');
      expect(status).toHaveProperty('host');
      expect(status).toHaveProperty('timeout');
      expect(status).toHaveProperty('circuitBreaker');
      expect(status).toHaveProperty('cache');
      
      expect(status.circuitBreaker).toHaveProperty('state');
      expect(status.circuitBreaker).toHaveProperty('failures');
      expect(status.circuitBreaker).toHaveProperty('successes');
      expect(status.circuitBreaker).toHaveProperty('rejections');
      
      expect(status.cache).toHaveProperty('size');
      expect(status.cache).toHaveProperty('maxAge');
    });

    it('should provide circuit breaker statistics', () => {
      const stats = client.getCircuitBreakerStats();
      
      expect(stats).toHaveProperty('state');
      expect(stats).toHaveProperty('stats');
      expect(stats).toHaveProperty('options');
    });
  });

  describe('Connection Management', () => {
    it('should test connection correctly', async () => {
      const mockClient = {
        PredictTrueProbability: vi.fn((req, opts, callback) => {
          callback(null, { probabilities: [0.33, 0.33, 0.34] });
        })
      };
      
      (client as any).client = mockClient;
      (client as any).connected = true;

      const isConnected = await client.testConnection();
      expect(isConnected).toBe(true);
    });

    it('should handle connection test failure', async () => {
      (client as any).connected = false;

      const isConnected = await client.testConnection();
      expect(isConnected).toBe(true); // Should still return true due to fallback
    });

    it('should close connection properly', () => {
      const mockClient = {
        close: vi.fn()
      };
      
      (client as any).client = mockClient;
      
      client.close();
      expect(mockClient.close).toHaveBeenCalled();
    });
  });
});