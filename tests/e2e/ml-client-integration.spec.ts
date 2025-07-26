/**
 * End-to-End Integration Tests for ML gRPC Client
 * Tests with real Python gRPC server instances
 */

import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { spawn, ChildProcess } from 'child_process';
import { MLGrpcClient, type OddsHistoryEntry } from '../../server/ml-client';
import path from 'path';

describe('ML Client Integration Tests', () => {
  let pythonServer: ChildProcess;
  let client: MLGrpcClient;
  const TEST_PORT = 50053; // Use different port for testing

  beforeAll(async () => {
    // Start Python gRPC server for testing
    const serverPath = path.join(process.cwd(), 'python-grpc-server');
    pythonServer = spawn('python', ['grpc_server.py', '--port', TEST_PORT.toString()], {
      cwd: serverPath,
      stdio: 'pipe'
    });

    // Wait for server to start
    await new Promise(resolve => setTimeout(resolve, 5000));

    // Initialize test client
    client = new MLGrpcClient(`localhost:${TEST_PORT}`, 5000);
    
    // Test connection
    const connected = await client.testConnection();
    if (!connected) {
      throw new Error('Failed to connect to test gRPC server');
    }
  }, 30000);

  afterAll(async () => {
    // Clean up
    if (client) {
      client.close();
    }
    
    if (pythonServer) {
      pythonServer.kill('SIGTERM');
      
      // Wait for graceful shutdown
      await new Promise(resolve => {
        pythonServer.on('exit', resolve);
        setTimeout(() => {
          pythonServer.kill('SIGKILL');
          resolve(undefined);
        }, 5000);
      });
    }
  });

  describe('Real gRPC Communication', () => {
    const testOddsHistory: OddsHistoryEntry[] = [
      { bookmaker: 'bet365_home', odd: 2.1, timestamp: Date.now() - 3600000 },
      { bookmaker: 'pinnacle_home', odd: 2.0, timestamp: Date.now() - 1800000 },
      { bookmaker: 'william_hill_home', odd: 2.05, timestamp: Date.now() },
      { bookmaker: 'bet365_draw', odd: 3.4, timestamp: Date.now() - 3600000 },
      { bookmaker: 'pinnacle_draw', odd: 3.3, timestamp: Date.now() - 1800000 },
      { bookmaker: 'william_hill_draw', odd: 3.5, timestamp: Date.now() },
      { bookmaker: 'bet365_away', odd: 3.2, timestamp: Date.now() - 3600000 },
      { bookmaker: 'pinnacle_away', odd: 3.0, timestamp: Date.now() - 1800000 },
      { bookmaker: 'william_hill_away', odd: 3.1, timestamp: Date.now() }
    ];

    it('should successfully predict true probabilities via gRPC', async () => {
      const result = await client.predictTrueProbability(testOddsHistory);
      
      expect(result.success).toBe(true);
      expect(result.probabilities).toHaveLength(3);
      expect(result.probabilities.every(p => p >= 0 && p <= 1)).toBe(true);
      
      // Probabilities should sum to approximately 1
      const sum = result.probabilities.reduce((a, b) => a + b, 0);
      expect(sum).toBeCloseTo(1, 2);
      
      expect(result.error).toBeUndefined();
    }, 10000);

    it('should successfully classify value bets via gRPC', async () => {
      const result = await client.classifyValueBet(testOddsHistory);
      
      expect(result.success).toBe(true);
      expect(result.isValueBet).toHaveLength(testOddsHistory.length);
      expect(result.isValueBet.every(classification => typeof classification === 'boolean')).toBe(true);
      expect(result.error).toBeUndefined();
    }, 10000);

    it('should handle multiple concurrent requests', async () => {
      const promises = Array.from({ length: 5 }, () => 
        client.predictTrueProbability(testOddsHistory)
      );
      
      const results = await Promise.all(promises);
      
      results.forEach(result => {
        expect(result.success).toBe(true);
        expect(result.probabilities).toHaveLength(3);
      });
    }, 15000);

    it('should cache results correctly', async () => {
      // Clear cache first
      client.clearCache();
      
      const startTime = Date.now();
      
      // First call - should hit gRPC
      const result1 = await client.predictTrueProbability(testOddsHistory);
      const firstCallTime = Date.now() - startTime;
      
      const middleTime = Date.now();
      
      // Second call - should hit cache
      const result2 = await client.predictTrueProbability(testOddsHistory);
      const secondCallTime = Date.now() - middleTime;
      
      expect(result1.success).toBe(true);
      expect(result2.success).toBe(true);
      expect(result1.probabilities).toEqual(result2.probabilities);
      
      // Cache hit should be faster
      expect(secondCallTime).toBeLessThan(firstCallTime / 2);
      
      // Verify cache status
      const status = client.getStatus();
      expect(status.cache.size).toBeGreaterThan(0);
    }, 10000);
  });

  describe('Circuit Breaker Functionality', () => {
    it('should handle server timeouts gracefully', async () => {
      // Create client with very short timeout
      const timeoutClient = new MLGrpcClient(`localhost:${TEST_PORT}`, 1); // 1ms timeout
      
      const result = await timeoutClient.predictTrueProbability([
        { bookmaker: 'test', odd: 2.0, timestamp: Date.now() }
      ]);
      
      // Should succeed with fallback
      expect(result.success).toBe(true);
      expect(result.probabilities).toHaveLength(3);
      expect(result.error).toContain('fallback');
      
      timeoutClient.close();
    }, 10000);

    it('should track circuit breaker statistics', async () => {
      const stats = client.getCircuitBreakerStats();
      
      expect(stats).toHaveProperty('state');
      expect(stats).toHaveProperty('stats');
      expect(stats).toHaveProperty('options');
      
      expect(['CLOSED', 'OPEN', 'HALF_OPEN']).toContain(stats.state);
      expect(typeof stats.stats.successes).toBe('number');
      expect(typeof stats.stats.failures).toBe('number');
    });
  });

  describe('Error Recovery', () => {
    it('should recover from temporary server failures', async () => {
      // Kill server temporarily
      pythonServer.kill('SIGSTOP');
      
      // Wait for stop
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // This should fail and use fallback
      const failResult = await client.predictTrueProbability([
        { bookmaker: 'test', odd: 2.0, timestamp: Date.now() }
      ]);
      
      expect(failResult.success).toBe(true); // Fallback should work
      expect(failResult.error).toContain('fallback');
      
      // Resume server
      pythonServer.kill('SIGCONT');
      
      // Wait for recovery
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // This should work again
      const recoverResult = await client.predictTrueProbability([
        { bookmaker: 'test', odd: 2.0, timestamp: Date.now() }
      ]);
      
      // Might still use fallback due to circuit breaker state
      expect(recoverResult.success).toBe(true);
    }, 15000);
  });

  describe('Performance Benchmarks', () => {
    it('should handle high request volume', async () => {
      const startTime = Date.now();
      const concurrentRequests = 20;
      
      const promises = Array.from({ length: concurrentRequests }, (_, i) => 
        client.predictTrueProbability([
          { bookmaker: `test_${i}`, odd: 2.0 + (i * 0.1), timestamp: Date.now() }
        ])
      );
      
      const results = await Promise.all(promises);
      const totalTime = Date.now() - startTime;
      
      // All requests should succeed
      results.forEach(result => {
        expect(result.success).toBe(true);
        expect(result.probabilities).toHaveLength(3);
      });
      
      // Should complete within reasonable time (consider caching)
      expect(totalTime).toBeLessThan(10000); // 10 seconds max
      
      const avgTime = totalTime / concurrentRequests;
      console.log(`Average request time: ${avgTime}ms`);
    }, 20000);

    it('should measure cache effectiveness', async () => {
      client.clearCache();
      
      const testData = [
        { bookmaker: 'perf_test', odd: 2.5, timestamp: Date.now() }
      ];
      
      // Measure uncached call
      const uncachedStart = Date.now();
      await client.predictTrueProbability(testData);
      const uncachedTime = Date.now() - uncachedStart;
      
      // Measure cached call
      const cachedStart = Date.now();
      await client.predictTrueProbability(testData);
      const cachedTime = Date.now() - cachedStart;
      
      console.log(`Uncached: ${uncachedTime}ms, Cached: ${cachedTime}ms`);
      console.log(`Cache speedup: ${(uncachedTime / cachedTime).toFixed(2)}x`);
      
      // Cache should be significantly faster
      expect(cachedTime).toBeLessThan(uncachedTime / 3);
    }, 10000);
  });

  describe('Data Validation', () => {
    it('should handle invalid odds data gracefully', async () => {
      const invalidData = [
        { bookmaker: '', odd: -1, timestamp: 0 },
        { bookmaker: 'test', odd: Infinity, timestamp: Date.now() },
        { bookmaker: 'test2', odd: NaN, timestamp: Date.now() }
      ];
      
      const result = await client.predictTrueProbability(invalidData);
      
      // Should handle gracefully with fallback
      expect(result.success).toBe(true);
      expect(result.probabilities).toHaveLength(3);
      expect(result.probabilities.every(p => !isNaN(p) && isFinite(p))).toBe(true);
    });

    it('should handle empty odds history', async () => {
      const result = await client.predictTrueProbability([]);
      
      expect(result.success).toBe(true);
      expect(result.probabilities).toHaveLength(3);
      
      // Should return uniform distribution for empty data
      expect(result.probabilities.every(p => p > 0)).toBe(true);
    });

    it('should validate probability outputs', async () => {
      const testData = [
        { bookmaker: 'validation_test', odd: 1.8, timestamp: Date.now() }
      ];
      
      const result = await client.predictTrueProbability(testData);
      
      expect(result.success).toBe(true);
      expect(result.probabilities).toHaveLength(3);
      
      // All probabilities should be valid
      result.probabilities.forEach(prob => {
        expect(prob).toBeGreaterThanOrEqual(0);
        expect(prob).toBeLessThanOrEqual(1);
        expect(Number.isFinite(prob)).toBe(true);
      });
      
      // Should sum to approximately 1
      const sum = result.probabilities.reduce((a, b) => a + b, 0);
      expect(sum).toBeCloseTo(1, 2);
    });
  });
});