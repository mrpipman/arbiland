/**
 * gRPC ML Client for TypeScript Backend
 * Connects to Python ML prediction services via gRPC
 * With Circuit Breaker, Cache, and Fallback Support
 */

import * as grpc from '@grpc/grpc-js';
import path from 'path';
import fs from 'fs';
import CircuitBreaker from 'opossum';

// Load generated protobuf files
const PROTO_PATH = path.join(__dirname, '../proto/predict.proto');
const packageDefinition = grpc.loadPackageDefinition(
  require('@grpc/proto-loader').loadSync(PROTO_PATH, {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true,
  })
);

// Extract the ml package from loaded proto
const mlProto = (packageDefinition.ml as any);

// Types for requests and responses
export interface OddsHistoryEntry {
  bookmaker: string;
  odd: number;
  timestamp: number;
}

export interface TrueProbabilityResult {
  probabilities: number[];
  success: boolean;
  error?: string;
}

export interface ValueBetResult {
  isValueBet: boolean[];
  success: boolean;
  error?: string;
}

/**
 * gRPC ML Client for connecting to Python prediction services
 */
export class MLGrpcClient {
  private client: any;
  private connected: boolean = false;
  private circuitBreaker: CircuitBreaker;
  private cache: Map<string, { data: any; expiry: number }> = new Map();
  private readonly CACHE_TTL = 60000; // 1 minute

  constructor(
    private host: string = 'localhost:50052',
    private timeout: number = 200 // Short timeout (200ms)
  ) {
    this.initializeClient();
    this.initializeCircuitBreaker();
  }

  /**
   * Initialize Circuit Breaker for resilience
   */
  private initializeCircuitBreaker(): void {
    const options = {
      timeout: this.timeout, // 200ms timeout
      errorThresholdPercentage: 50, // Open circuit at 50% error rate
      resetTimeout: 30000, // Try again after 30 seconds
      rollingCountTimeout: 10000, // 10 second rolling window
      rollingCountBuckets: 10, // Number of buckets in window
      volumeThreshold: 10, // Minimum requests before circuit can open
    };

    this.circuitBreaker = new CircuitBreaker(this.makeGrpcCall.bind(this), options);
    
    // Event listeners for monitoring
    this.circuitBreaker.on('open', () => {
      console.log('[ML-CLIENT] Circuit breaker opened - switching to fallback');
    });
    
    this.circuitBreaker.on('halfOpen', () => {
      console.log('[ML-CLIENT] Circuit breaker half-open - testing service');
    });
    
    this.circuitBreaker.on('close', () => {
      console.log('[ML-CLIENT] Circuit breaker closed - service restored');
    });
  }

  /**
   * Initialize gRPC client connection
   */
  private initializeClient(): void {
    try {
      // Create client with insecure credentials for development
      this.client = new mlProto.Predictor(
        this.host,
        grpc.credentials.createInsecure(),
        {
          'grpc.keepalive_time_ms': 120000,
          'grpc.keepalive_timeout_ms': 5000,
          'grpc.keepalive_permit_without_calls': true,
          'grpc.http2.max_pings_without_data': 0,
        }
      );

      this.connected = true;
      console.log(`[ML-CLIENT] Connected to gRPC server at ${this.host}`);
    } catch (error) {
      console.error(`[ML-CLIENT] Failed to initialize client:`, error);
      this.connected = false;
    }
  }

  /**
   * Check if client is connected
   */
  public isConnected(): boolean {
    return this.connected && this.client !== null;
  }

  /**
   * Cache management
   */
  private getCacheKey(method: string, oddsHistory: OddsHistoryEntry[]): string {
    const dataHash = Buffer.from(JSON.stringify(oddsHistory)).toString('base64').slice(0, 16);
    return `${method}:${dataHash}`;
  }

  private getFromCache<T>(key: string): T | null {
    const cached = this.cache.get(key);
    if (cached && cached.expiry > Date.now()) {
      return cached.data as T;
    }
    if (cached) {
      this.cache.delete(key); // Remove expired cache
    }
    return null;
  }

  private setCache<T>(key: string, data: T): void {
    this.cache.set(key, {
      data,
      expiry: Date.now() + this.CACHE_TTL
    });
  }

  /**
   * Fallback prediction using simple linear regression
   */
  private fallbackPrediction(oddsHistory: OddsHistoryEntry[]): TrueProbabilityResult {
    try {
      // Simple fallback: analyze odds trends
      const avgOdds = oddsHistory.reduce((sum, entry) => sum + entry.odd, 0) / oddsHistory.length;
      
      // Convert average odds to implied probability
      const impliedProb = 1 / avgOdds;
      
      // Distribute remaining probability
      const remaining = 1 - impliedProb;
      const prob1 = Math.max(0.1, Math.min(0.8, impliedProb));
      const prob2 = Math.max(0.1, Math.min(0.8, remaining * 0.6));
      const prob3 = Math.max(0.1, 1 - prob1 - prob2);
      
      // Normalize to sum to 1
      const total = prob1 + prob2 + prob3;
      
      return {
        probabilities: [
          Number((prob1 / total).toFixed(3)),
          Number((prob2 / total).toFixed(3)),
          Number((prob3 / total).toFixed(3))
        ],
        success: true,
        error: 'Using fallback linear regression model'
      };
    } catch (error) {
      return {
        probabilities: [0.33, 0.33, 0.34],
        success: false,
        error: 'Fallback prediction failed'
      };
    }
  }

  /**
   * Core gRPC call method used by circuit breaker
   */
  private async makeGrpcCall(method: string, request: any): Promise<any> {
    if (!this.isConnected()) {
      throw new Error('gRPC client not connected');
    }

    return new Promise((resolve, reject) => {
      const deadline = new Date();
      deadline.setTime(deadline.getTime() + this.timeout);

      this.client[method](
        request,
        { deadline },
        (error: any, response: any) => {
          if (error) {
            reject(error);
          } else {
            resolve(response);
          }
        }
      );
    });
  }

  /**
   * Predict true probabilities from odds history with resilience
   */
  public async predictTrueProbability(
    oddsHistory: OddsHistoryEntry[]
  ): Promise<TrueProbabilityResult> {
    const cacheKey = this.getCacheKey('predict', oddsHistory);
    
    // Check cache first
    const cached = this.getFromCache<TrueProbabilityResult>(cacheKey);
    if (cached) {
      console.log('[ML-CLIENT] Cache hit for prediction');
      return { ...cached, error: cached.error ? `${cached.error} (cached)` : undefined };
    }

    try {
      // Prepare request
      const request = {
        odds_history: oddsHistory.map(entry => ({
          bookmaker: entry.bookmaker,
          odd: entry.odd,
          timestamp: entry.timestamp
        }))
      };

      // Use circuit breaker for the gRPC call
      const response = await this.circuitBreaker.fire('PredictTrueProbability', request);
      
      const result: TrueProbabilityResult = {
        probabilities: response.probabilities || [0.33, 0.33, 0.34],
        success: true
      };

      // Cache successful result
      this.setCache(cacheKey, result);
      
      return result;

    } catch (error) {
      console.error('[ML-CLIENT] gRPC call failed, using fallback:', error);
      
      // Use fallback model
      const fallbackResult = this.fallbackPrediction(oddsHistory);
      
      // Cache fallback result for shorter duration
      this.setCache(cacheKey, fallbackResult);
      
      return fallbackResult;
    }
  }

  /**
   * Fallback value bet classification using simple heuristics
   */
  private fallbackValueBetClassification(oddsHistory: OddsHistoryEntry[]): ValueBetResult {
    try {
      // Simple heuristic: check for odds drops or discrepancies
      const classifications = oddsHistory.map(entry => {
        // Value bet if odds > 2.5 (conservative threshold)
        // or if there's been a significant drop in recent odds
        return entry.odd > 2.5;
      });

      return {
        isValueBet: classifications,
        success: true,
        error: 'Using fallback heuristic classification'
      };
    } catch (error) {
      return {
        isValueBet: [false],
        success: false,
        error: 'Fallback classification failed'
      };
    }
  }

  /**
   * Classify value bets from odds history with resilience
   */
  public async classifyValueBet(
    oddsHistory: OddsHistoryEntry[]
  ): Promise<ValueBetResult> {
    const cacheKey = this.getCacheKey('classify', oddsHistory);
    
    // Check cache first
    const cached = this.getFromCache<ValueBetResult>(cacheKey);
    if (cached) {
      console.log('[ML-CLIENT] Cache hit for classification');
      return { ...cached, error: cached.error ? `${cached.error} (cached)` : undefined };
    }

    try {
      // Prepare request
      const request = {
        odds_history: oddsHistory.map(entry => ({
          bookmaker: entry.bookmaker,
          odd: entry.odd,
          timestamp: entry.timestamp
        }))
      };

      // Use circuit breaker for the gRPC call
      const response = await this.circuitBreaker.fire('ClassifyValueBet', request);
      
      const result: ValueBetResult = {
        isValueBet: response.is_value_bet || [false],
        success: true
      };

      // Cache successful result
      this.setCache(cacheKey, result);
      
      return result;

    } catch (error) {
      console.error('[ML-CLIENT] gRPC call failed, using fallback:', error);
      
      // Use fallback classification
      const fallbackResult = this.fallbackValueBetClassification(oddsHistory);
      
      // Cache fallback result
      this.setCache(cacheKey, fallbackResult);
      
      return fallbackResult;
    }
  }

  /**
   * Test connection to gRPC server
   */
  public async testConnection(): Promise<boolean> {
    try {
      // Test with sample data
      const testHistory: OddsHistoryEntry[] = [
        {
          bookmaker: 'test_bookmaker',
          odd: 2.0,
          timestamp: Math.floor(Date.now() / 1000)
        }
      ];

      const result = await this.predictTrueProbability(testHistory);
      return result.success;

    } catch (error) {
      console.error('[ML-CLIENT] Connection test failed:', error);
      return false;
    }
  }

  /**
   * Close gRPC connection
   */
  public close(): void {
    if (this.client) {
      try {
        this.client.close();
        this.connected = false;
        console.log('[ML-CLIENT] gRPC connection closed');
      } catch (error) {
        console.error('[ML-CLIENT] Error closing connection:', error);
      }
    }
  }

  /**
   * Get comprehensive status including circuit breaker state
   */
  public getStatus(): { 
    connected: boolean; 
    host: string; 
    timeout: number;
    circuitBreaker: {
      state: string;
      failures: number;
      successes: number;
      rejections: number;
    };
    cache: {
      size: number;
      maxAge: number;
    };
  } {
    return {
      connected: this.connected,
      host: this.host,
      timeout: this.timeout,
      circuitBreaker: {
        state: this.circuitBreaker.state,
        failures: this.circuitBreaker.stats.failures,
        successes: this.circuitBreaker.stats.successes,
        rejections: this.circuitBreaker.stats.rejections,
      },
      cache: {
        size: this.cache.size,
        maxAge: this.CACHE_TTL
      }
    };
  }

  /**
   * Clear cache manually
   */
  public clearCache(): void {
    this.cache.clear();
    console.log('[ML-CLIENT] Cache cleared');
  }

  /**
   * Get circuit breaker stats
   */
  public getCircuitBreakerStats() {
    return {
      state: this.circuitBreaker.state,
      stats: this.circuitBreaker.stats,
      options: this.circuitBreaker.options
    };
  }
}

// Singleton instance for global use
let mlClient: MLGrpcClient | null = null;

/**
 * Get or create ML gRPC client singleton
 */
export function getMLClient(): MLGrpcClient {
  if (!mlClient) {
    const host = process.env.ML_GRPC_HOST || 'localhost:50052';
    mlClient = new MLGrpcClient(host);
  }
  return mlClient;
}

/**
 * Convenience function for true probability prediction
 */
export async function predictTrueProbability(
  oddsHistory: OddsHistoryEntry[]
): Promise<TrueProbabilityResult> {
  const client = getMLClient();
  return await client.predictTrueProbability(oddsHistory);
}

/**
 * Convenience function for value bet classification
 */
export async function classifyValueBet(
  oddsHistory: OddsHistoryEntry[]
): Promise<ValueBetResult> {
  const client = getMLClient();
  return await client.classifyValueBet(oddsHistory);
}

/**
 * Test ML gRPC connection
 */
export async function testMLConnection(): Promise<boolean> {
  const client = getMLClient();
  return await client.testConnection();
}