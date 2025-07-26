import type { Request, Response, NextFunction } from 'express';
import Redis, { Cluster } from 'ioredis';
import * as os from 'os-utils';

// Prometheus-compatible metrics collector
class RateLimitMetrics {
  private static instance: RateLimitMetrics;
  
  // Metrics counters
  private requestsTotal: Map<string, number> = new Map();
  private requestsDenied: Map<string, number> = new Map();
  private currentWindowCount: Map<string, number> = new Map();
  private bucketTokensUsed: Map<string, number> = new Map();
  private cpuLoadSamples: number[] = [];
  private lastMetricsReset: number = Date.now();

  static getInstance(): RateLimitMetrics {
    if (!RateLimitMetrics.instance) {
      RateLimitMetrics.instance = new RateLimitMetrics();
    }
    return RateLimitMetrics.instance;
  }

  incrementRequestsTotal(endpoint: string, algorithm: string = 'sliding-window'): void {
    const key = `${endpoint}:${algorithm}`;
    this.requestsTotal.set(key, (this.requestsTotal.get(key) || 0) + 1);
  }

  incrementRequestsDenied(endpoint: string, algorithm: string = 'sliding-window'): void {
    const key = `${endpoint}:${algorithm}`;
    this.requestsDenied.set(key, (this.requestsDenied.get(key) || 0) + 1);
  }

  updateCurrentWindowCount(endpoint: string, count: number): void {
    this.currentWindowCount.set(endpoint, count);
  }

  incrementBucketTokensUsed(endpoint: string): void {
    this.bucketTokensUsed.set(endpoint, (this.bucketTokensUsed.get(endpoint) || 0) + 1);
  }

  addCpuLoadSample(cpuUsage: number): void {
    this.cpuLoadSamples.push(cpuUsage);
    // Keep only last 100 samples
    if (this.cpuLoadSamples.length > 100) {
      this.cpuLoadSamples.shift();
    }
  }

  getPrometheusMetrics(): string {
    const now = Date.now();
    const uptime = (now - this.lastMetricsReset) / 1000;
    
    let metrics = `# HELP rate_limit_requests_total Total number of requests processed by rate limiter
# TYPE rate_limit_requests_total counter
`;

    // Requests total metrics
    Array.from(this.requestsTotal.entries()).forEach(([key, value]) => {
      const [endpoint, algorithm] = key.split(':');
      metrics += `rate_limit_requests_total{endpoint="${endpoint}",algorithm="${algorithm}"} ${value}\n`;
    });

    metrics += `
# HELP rate_limit_requests_denied_total Total number of requests denied by rate limiter
# TYPE rate_limit_requests_denied_total counter
`;

    // Requests denied metrics
    Array.from(this.requestsDenied.entries()).forEach(([key, value]) => {
      const [endpoint, algorithm] = key.split(':');
      metrics += `rate_limit_requests_denied_total{endpoint="${endpoint}",algorithm="${algorithm}"} ${value}\n`;
    });

    metrics += `
# HELP rate_limit_current_window_count Current count in sliding window
# TYPE rate_limit_current_window_count gauge
`;

    // Current window count metrics
    Array.from(this.currentWindowCount.entries()).forEach(([endpoint, count]) => {
      metrics += `rate_limit_current_window_count{endpoint="${endpoint}"} ${count}\n`;
    });

    metrics += `
# HELP rate_limit_bucket_tokens_used_total Total tokens consumed from token buckets
# TYPE rate_limit_bucket_tokens_used_total counter
`;

    // Token bucket metrics
    Array.from(this.bucketTokensUsed.entries()).forEach(([endpoint, count]) => {
      metrics += `rate_limit_bucket_tokens_used_total{endpoint="${endpoint}"} ${count}\n`;
    });

    // CPU and system metrics
    const avgCpu = this.cpuLoadSamples.length > 0 
      ? this.cpuLoadSamples.reduce((a, b) => a + b, 0) / this.cpuLoadSamples.length 
      : 0;

    metrics += `
# HELP rate_limit_cpu_usage_percent Current CPU usage percentage
# TYPE rate_limit_cpu_usage_percent gauge
rate_limit_cpu_usage_percent ${avgCpu}

# HELP rate_limit_uptime_seconds Rate limiter uptime in seconds
# TYPE rate_limit_uptime_seconds counter
rate_limit_uptime_seconds ${uptime}

# HELP rate_limit_redis_connected Redis connection status (1=connected, 0=disconnected)
# TYPE rate_limit_redis_connected gauge
rate_limit_redis_connected 0
`;

    return metrics;
  }

  reset(): void {
    this.requestsTotal.clear();
    this.requestsDenied.clear();
    this.currentWindowCount.clear();
    this.bucketTokensUsed.clear();
    this.cpuLoadSamples = [];
    this.lastMetricsReset = Date.now();
  }
}

const metrics = RateLimitMetrics.getInstance();

interface RateLimitRecord {
  count: number;
  resetTime: number;
  windowStart: number;
  tokens?: number;
  lastRefill?: number;
}

interface RateLimitConfig {
  windowMs: number; // Time window in milliseconds
  maxRequests: number; // Maximum requests per window
  skipSuccessfulRequests?: boolean;
  skipFailedRequests?: boolean;
  keyGenerator?: (req: Request) => string;
  onLimitReached?: (req: Request, res: Response) => void;
  // Token bucket configuration
  bucketSize?: number; // Maximum tokens in bucket (burst capacity)
  refillRate?: number; // Tokens per second refill rate
  enableTokenBucket?: boolean; // Enable hybrid mode
}

class RedisRateLimitStore {
  private redis: Redis | Cluster;
  private isCluster: boolean;
  private memoryFallback: Map<string, RateLimitRecord> = new Map();
  private connectionState: 'connected' | 'disconnected' | 'unknown' = 'unknown';

  constructor() {
    // Check if Redis Cluster is configured
    const clusterNodes = process.env.REDIS_CLUSTER_NODES;
    
    if (clusterNodes) {
      // Parse cluster nodes: "host1:port1,host2:port2,host3:port3"
      const nodes = clusterNodes.split(',').map(node => {
        const [host, port] = node.trim().split(':');
        return { host, port: parseInt(port) || 6379 };
      });

      this.isCluster = true;
      this.redis = new Cluster(nodes, {
        redisOptions: {
          password: process.env.REDIS_PASSWORD,
          connectTimeout: 10000,
          lazyConnect: true,
          maxRetriesPerRequest: 3,
        },
        enableOfflineQueue: false,
        retryDelayOnFailover: 100,
        maxRedirections: 16,
        scaleReads: 'slave',
        slotsRefreshTimeout: 10000,
        slotsRefreshInterval: 5000,
      });

      console.log(`[redis-cluster] Initializing Redis Cluster with ${nodes.length} nodes:`, 
        nodes.map(n => `${n.host}:${n.port}`).join(', '));
    } else {
      // Single Redis instance fallback
      this.isCluster = false;
      this.redis = new Redis({
        host: process.env.REDIS_HOST || 'localhost',
        port: parseInt(process.env.REDIS_PORT || '6379'),
        password: process.env.REDIS_PASSWORD,
        db: parseInt(process.env.REDIS_DB || '0'),
        enableReadyCheck: false,
        maxRetriesPerRequest: 3,
        lazyConnect: true,
      });

      console.log(`[redis] Initializing single Redis instance at ${process.env.REDIS_HOST || 'localhost'}:${process.env.REDIS_PORT || '6379'}`);
    }

    // Handle Redis/Cluster connection events
    this.redis.on('connect', () => {
      const connectionType = this.isCluster ? 'Redis Cluster' : 'Redis server';
      console.log(`[redis] Connected to ${connectionType}`);
      this.connectionState = 'connected';
    });

    this.redis.on('error', (err) => {
      console.error('[redis] Redis connection error:', err.message);
      this.connectionState = 'disconnected';
    });

    this.redis.on('ready', () => {
      const connectionType = this.isCluster ? 'Redis Cluster' : 'Redis connection';
      console.log(`[redis] ${connectionType} ready`);
      this.connectionState = 'connected';
    });

    // Cluster-specific events
    if (this.isCluster) {
      (this.redis as Cluster).on('node error', (err, node) => {
        console.error(`[redis-cluster] Node error on ${node.options.host}:${node.options.port}:`, err.message);
      });

      (this.redis as Cluster).on('failover', () => {
        console.log('[redis-cluster] Failover completed, cluster topology updated');
      });
    }
  }

  private getRedisKey(key: string, keyType: 'sliding' | 'bucket' = 'sliding'): string {
    // For cluster mode, ensure consistent hashing by using hash tags
    const baseKey = keyType === 'bucket' ? `token_bucket:${key}` : `rate_limit:${key}`;
    
    if (this.isCluster) {
      // Use hash tags to ensure related keys are on the same slot
      // This is crucial for Lua scripts that operate on multiple keys
      const hashTag = this.getHashTag(key);
      return `{${hashTag}}:${baseKey}`;
    }
    
    return baseKey;
  }

  private getHashTag(key: string): string {
    // Create a consistent hash tag for related rate limit operations
    // This ensures all operations for a user/API key are on the same Redis node
    const segments = key.split(':');
    if (segments.length > 1) {
      // Use the identifier (e.g., user ID, API key) as the hash tag
      return segments[segments.length - 1];
    }
    return key;
  }

  async getSlidingWindow(key: string, windowMs: number): Promise<RateLimitRecord | undefined> {
    try {
      const redisKey = this.getRedisKey(key);
      const now = Date.now();
      const windowStart = now - windowMs;

      // Sliding window query using sorted sets
      const luaScript = `
        local key = KEYS[1]
        local now = tonumber(ARGV[1])
        local windowStart = tonumber(ARGV[2])
        
        -- Remove expired entries
        redis.call('ZREMRANGEBYSCORE', key, '-inf', windowStart)
        
        -- Count current entries
        local count = redis.call('ZCARD', key)
        
        -- Get oldest entry timestamp
        local oldestEntry = redis.call('ZRANGE', key, 0, 0, 'WITHSCORES')
        local oldestTimestamp = now
        if #oldestEntry > 0 then
          oldestTimestamp = tonumber(oldestEntry[2])
        end
        
        return {count, oldestTimestamp}
      `;

      const result = await this.redis.eval(
        luaScript,
        1,
        redisKey,
        now.toString(),
        windowStart.toString()
      ) as [number, number];

      if (result[0] === 0) {
        return undefined;
      }

      return {
        count: result[0],
        resetTime: Math.ceil(result[1]) + windowMs,
        windowStart: result[1],
      };
    } catch (error) {
      console.error('[redis] Error getting sliding window record:', error);
      return undefined;
    }
  }

  async set(key: string, record: RateLimitRecord): Promise<void> {
    try {
      const redisKey = this.getRedisKey(key);
      const ttlSeconds = Math.ceil((record.resetTime - Date.now()) / 1000);
      
      if (ttlSeconds > 0) {
        // For sliding window, we maintain the sorted set structure
        // This method is kept for compatibility but in sliding window we use ZADD operations
        const pipeline = this.redis.pipeline();
        pipeline.expire(redisKey, ttlSeconds);
        await pipeline.exec();
      }
    } catch (error) {
      console.error('[redis] Error setting sliding window record:', error);
    }
  }

  // Expose the redis key method for advanced operations
  getRedisKeyAdvanced(key: string): string {
    return `rate_limit:${key}`;
  }

  async incrementSlidingWindow(key: string, windowMs: number): Promise<RateLimitRecord> {
    try {
      // Check Redis connection first
      const isConnected = await this.ping();
      if (!isConnected) {
        console.warn('[redis] Redis unavailable, using memory fallback');
        return this.getMemoryFallback(key, windowMs);
      }
      const redisKey = this.getRedisKey(key, 'sliding');
      const now = Date.now();
      const windowStart = now - windowMs;
      const resetTime = now + windowMs; // Next possible reset time
      const ttlSeconds = Math.ceil((windowMs * 1.1) / 1000); // TTL slightly above window size

      // Sliding window Lua script using sorted sets
      const luaScript = `
        local key = KEYS[1]
        local now = tonumber(ARGV[1])
        local windowStart = tonumber(ARGV[2])
        local ttl = tonumber(ARGV[3])
        
        -- Remove entries older than the window
        redis.call('ZREMRANGEBYSCORE', key, '-inf', windowStart)
        
        -- Add current timestamp with unique score (add microsecond precision)
        local score = now + (redis.call('TIME')[2] / 1000000)
        redis.call('ZADD', key, score, tostring(score))
        
        -- Count entries in current window
        local count = redis.call('ZCARD', key)
        
        -- Get oldest entry timestamp for reset calculation
        local oldestEntry = redis.call('ZRANGE', key, 0, 0, 'WITHSCORES')
        local oldestTimestamp = now
        if #oldestEntry > 0 then
          oldestTimestamp = tonumber(oldestEntry[2])
        end
        
        -- Set TTL to prevent memory leaks
        redis.call('EXPIRE', key, ttl)
        
        return {count, oldestTimestamp, now}
      `;

      const result = await this.redis.eval(
        luaScript,
        1,
        redisKey,
        now.toString(),
        windowStart.toString(),
        ttlSeconds.toString()
      ) as [number, number, number];

      return {
        count: result[0],
        resetTime: Math.ceil(result[1]) + windowMs, // Reset when oldest entry expires
        windowStart: result[1], // Oldest entry timestamp
      };
    } catch (error) {
      console.error('[redis] Error incrementing sliding window:', error);
      return this.getMemoryFallback(key, windowMs);
    }
  }

  async hybridRateLimit(
    key: string, 
    windowMs: number, 
    maxRequests: number,
    bucketSize: number = Math.ceil(maxRequests * 0.2), // 20% of window limit as burst
    refillRate: number = maxRequests / (windowMs / 1000) // Tokens per second
  ): Promise<RateLimitRecord & { allowed: boolean; burstUsed: boolean }> {
    try {
      const slidingKey = this.getRedisKey(key, 'sliding');
      const bucketKey = this.getRedisKey(key, 'bucket');
      const now = Date.now();
      const windowStart = now - windowMs;
      const ttlSeconds = Math.ceil((windowMs * 1.1) / 1000);

      // Hybrid token bucket + sliding window Lua script
      const luaScript = `
        local slidingKey = KEYS[1]
        local bucketKey = KEYS[2]
        local now = tonumber(ARGV[1])
        local windowStart = tonumber(ARGV[2])
        local maxRequests = tonumber(ARGV[3])
        local bucketSize = tonumber(ARGV[4])
        local refillRate = tonumber(ARGV[5])
        local ttl = tonumber(ARGV[6])
        
        -- === TOKEN BUCKET LOGIC ===
        -- Get current bucket state
        local bucketData = redis.call('HMGET', bucketKey, 'tokens', 'lastRefill')
        local tokens = tonumber(bucketData[1]) or bucketSize
        local lastRefill = tonumber(bucketData[2]) or now
        
        -- Calculate tokens to add based on time elapsed
        local timeDelta = (now - lastRefill) / 1000 -- Convert to seconds
        local tokensToAdd = math.floor(timeDelta * refillRate)
        tokens = math.min(bucketSize, tokens + tokensToAdd)
        
        -- Check if we can consume a token (allow burst)
        local burstAllowed = tokens > 0
        local burstUsed = false
        
        if burstAllowed then
          tokens = tokens - 1
          burstUsed = true
          -- Update bucket state
          redis.call('HMSET', bucketKey, 'tokens', tokens, 'lastRefill', now)
          redis.call('EXPIRE', bucketKey, ttl)
          
          -- Still track in sliding window for overall limit
          redis.call('ZREMRANGEBYSCORE', slidingKey, '-inf', windowStart)
          local score = now + (redis.call('TIME')[2] / 1000000)
          redis.call('ZADD', slidingKey, score, tostring(score))
          redis.call('EXPIRE', slidingKey, ttl)
          
          local count = redis.call('ZCARD', slidingKey)
          local oldestEntry = redis.call('ZRANGE', slidingKey, 0, 0, 'WITHSCORES')
          local oldestTimestamp = now
          if #oldestEntry > 0 then
            oldestTimestamp = tonumber(oldestEntry[2])
          end
          
          return {1, count, oldestTimestamp, tokens, now, burstUsed and 1 or 0}
        end
        
        -- === SLIDING WINDOW FALLBACK ===
        -- Remove expired entries
        redis.call('ZREMRANGEBYSCORE', slidingKey, '-inf', windowStart)
        local count = redis.call('ZCARD', slidingKey)
        
        -- Check sliding window limit
        if count >= maxRequests then
          -- Rate limited
          local oldestEntry = redis.call('ZRANGE', slidingKey, 0, 0, 'WITHSCORES')
          local oldestTimestamp = now
          if #oldestEntry > 0 then
            oldestTimestamp = tonumber(oldestEntry[2])
          end
          return {0, count, oldestTimestamp, tokens, now, 0}
        end
        
        -- Add to sliding window
        local score = now + (redis.call('TIME')[2] / 1000000)
        redis.call('ZADD', slidingKey, score, tostring(score))
        redis.call('EXPIRE', slidingKey, ttl)
        
        count = count + 1
        local oldestEntry = redis.call('ZRANGE', slidingKey, 0, 0, 'WITHSCORES')
        local oldestTimestamp = now
        if #oldestEntry > 0 then
          oldestTimestamp = tonumber(oldestEntry[2])
        end
        
        -- Update bucket timestamp (even if not used)
        redis.call('HMSET', bucketKey, 'tokens', tokens, 'lastRefill', now)
        redis.call('EXPIRE', bucketKey, ttl)
        
        return {1, count, oldestTimestamp, tokens, now, 0}
      `;

      const result = await this.redis.eval(
        luaScript,
        2,
        slidingKey,
        bucketKey,
        now.toString(),
        windowStart.toString(),
        maxRequests.toString(),
        bucketSize.toString(),
        refillRate.toString(),
        ttlSeconds.toString()
      ) as [number, number, number, number, number, number];

      const [allowed, count, oldestTimestamp, tokens, timestamp, burstUsedFlag] = result;

      return {
        count,
        resetTime: Math.ceil(oldestTimestamp) + windowMs,
        windowStart: oldestTimestamp,
        tokens,
        lastRefill: timestamp,
        allowed: allowed === 1,
        burstUsed: burstUsedFlag === 1,
      };
    } catch (error) {
      console.error('[redis] Error in hybrid rate limiting:', error);
      // Fallback to sliding window only
      const fallback = await this.incrementSlidingWindow(key, windowMs);
      return {
        ...fallback,
        tokens: 0,
        lastRefill: Date.now(),
        allowed: fallback.count <= maxRequests,
        burstUsed: false,
      };
    }
  }

  async delete(key: string): Promise<void> {
    try {
      const redisKey = this.getRedisKey(key);
      await this.redis.del(redisKey);
    } catch (error) {
      console.error('[redis] Error deleting rate limit record:', error);
    }
  }

  async getAllKeys(): Promise<string[]> {
    try {
      if (this.isCluster) {
        // For clusters, we need to scan all nodes
        const cluster = this.redis as Cluster;
        const allKeys: string[] = [];
        
        // Get all master nodes and scan each one
        const nodes = cluster.nodes('master');
        for (const node of nodes) {
          const slidingKeys = await node.keys('*rate_limit:*');
          const bucketKeys = await node.keys('*token_bucket:*');
          allKeys.push(...slidingKeys, ...bucketKeys);
        }
        
        return allKeys.map(key => key.replace(/.*(?:rate_limit|token_bucket):/, ''));
      } else {
        const slidingKeys = await this.redis.keys('rate_limit:*');
        const bucketKeys = await this.redis.keys('token_bucket:*');
        const allKeys = [...slidingKeys, ...bucketKeys];
        return allKeys.map(key => key.replace(/^(?:rate_limit|token_bucket):/, ''));
      }
    } catch (error) {
      console.error('[redis] Error getting all keys:', error);
      return [];
    }
  }

  async getStats(): Promise<{ totalKeys: number; totalRequests: number; clusterInfo?: any }> {
    try {
      let allKeys: string[] = [];
      let clusterInfo = undefined;
      
      if (this.isCluster) {
        const cluster = this.redis as Cluster;
        const nodes = cluster.nodes('master');
        
        // Collect cluster information
        clusterInfo = {
          nodeCount: nodes.length,
          nodes: nodes.map(node => ({
            host: node.options.host,
            port: node.options.port,
            status: node.status,
          })),
        };
        
        // Get keys from all nodes (both sliding window and token buckets)
        for (const node of nodes) {
          try {
            const slidingKeys = await node.keys('*rate_limit:*');
            const bucketKeys = await node.keys('*token_bucket:*');
            allKeys.push(...slidingKeys, ...bucketKeys);
          } catch (nodeError) {
            console.warn(`[redis-cluster] Error getting keys from node ${node.options.host}:${node.options.port}:`, nodeError);
          }
        }
      } else {
        const slidingKeys = await this.redis.keys('rate_limit:*');
        const bucketKeys = await this.redis.keys('token_bucket:*');
        allKeys = [...slidingKeys, ...bucketKeys];
      }
      
      let totalRequests = 0;
      const totalKeys = allKeys.length;

      for (const key of allKeys) {
        try {
          if (key.includes('rate_limit:')) {
            // Sliding window keys use sorted sets
            const count = await this.redis.zcard(key);
            totalRequests += count;
          } else if (key.includes('token_bucket:')) {
            // Token bucket keys use hashes, count as 1 active bucket
            const exists = await this.redis.exists(key);
            if (exists) totalRequests += 1;
          }
        } catch (keyError) {
          console.warn(`[redis] Error getting stats for key ${key}:`, keyError);
        }
      }

      return {
        totalKeys,
        totalRequests,
        clusterInfo,
      };
    } catch (error) {
      console.error('[redis] Error getting stats:', error);
      return { totalKeys: 0, totalRequests: 0 };
    }
  }

  async destroy(): Promise<void> {
    try {
      await this.redis.quit();
    } catch (error) {
      console.error('[redis] Error closing Redis connection:', error);
    }
  }

  // Memory fallback for when Redis is unavailable
  private getMemoryFallback(key: string, windowMs: number): RateLimitRecord {
    const now = Date.now();
    const existing = this.memoryFallback.get(key);
    
    if (existing && (now - existing.windowStart) < windowMs) {
      // Within the same window, increment count
      existing.count += 1;
      this.memoryFallback.set(key, existing);
      return existing;
    } else {
      // New window or expired, reset
      const newRecord: RateLimitRecord = {
        count: 1,
        resetTime: now + windowMs,
        windowStart: now
      };
      this.memoryFallback.set(key, newRecord);
      return newRecord;
    }
  }

  // Method to test Redis connectivity
  async ping(): Promise<boolean> {
    try {
      if (this.connectionState === 'disconnected') {
        return false;
      }
      const result = await this.redis.ping();
      this.connectionState = 'connected';
      return result === 'PONG';
    } catch (error) {
      this.connectionState = 'disconnected';
      return false;
    }
  }
}

const rateLimitStore = new RedisRateLimitStore();

// Dynamic rate limiting based on CPU load
class CPULoadMonitor {
  private currentCPUUsage: number = 0;
  private lastUpdateTime: number = 0;
  private readonly updateIntervalMs = 5000; // Update every 5 seconds

  constructor() {
    this.updateCPUUsage();
    // Set up periodic CPU monitoring
    setInterval(() => {
      this.updateCPUUsage();
    }, this.updateIntervalMs);
  }

  private updateCPUUsage(): void {
    os.cpuUsage((percentage) => {
      this.currentCPUUsage = percentage * 100; // Convert to percentage
      this.lastUpdateTime = Date.now();
      
      // Add CPU sample to metrics
      metrics.addCpuLoadSample(this.currentCPUUsage);
      
      if (this.currentCPUUsage > 70) {
        console.log(`[cpu-monitor] High CPU usage detected: ${this.currentCPUUsage.toFixed(1)}% - Rate limits will be reduced`);
      } else if (this.currentCPUUsage < 30) {
        console.log(`[cpu-monitor] Low CPU usage: ${this.currentCPUUsage.toFixed(1)}% - Rate limits restored to default`);
      }
    });
  }

  getCPUUsage(): number {
    return this.currentCPUUsage;
  }

  getLoadFactor(): number {
    if (this.currentCPUUsage > 70) {
      // Reduce limits by 50% when CPU > 70%
      return 0.5;
    } else if (this.currentCPUUsage < 30) {
      // Restore to default when CPU < 30%
      return 1.0;
    } else {
      // Gradual scaling between 30-70%
      const scaleFactor = 1.0 - ((this.currentCPUUsage - 30) / 40) * 0.5;
      return Math.max(0.5, scaleFactor);
    }
  }

  getStats(): { cpuUsage: number; loadFactor: number; lastUpdate: number; status: string } {
    const loadFactor = this.getLoadFactor();
    let status = 'normal';
    
    if (this.currentCPUUsage > 70) {
      status = 'high-load';
    } else if (this.currentCPUUsage < 30) {
      status = 'low-load';
    }

    return {
      cpuUsage: this.currentCPUUsage,
      loadFactor,
      lastUpdate: this.lastUpdateTime,
      status,
    };
  }
}

const cpuMonitor = new CPULoadMonitor();

// Hybrid rate limit configurations with token bucket support
export const rateLimitConfigs: Record<string, RateLimitConfig> = {
  // Standard API routes - 100 requests per 15 minutes with burst
  standard: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    maxRequests: 100,
    enableTokenBucket: true,
    bucketSize: 20, // Allow burst of 20 requests
    refillRate: 100 / (15 * 60), // ~0.11 tokens per second
  },
  // Authentication routes - 5 requests per 15 minutes (no burst for security)
  auth: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    maxRequests: 5,
    enableTokenBucket: false, // No burst for auth
  },
  // Admin routes - 200 requests per 15 minutes with large burst
  admin: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    maxRequests: 200,
    enableTokenBucket: true,
    bucketSize: 50, // Allow burst of 50 operations
    refillRate: 200 / (15 * 60), // ~0.22 tokens per second
  },
  // Betting operations - 50 requests per 15 minutes with moderate burst
  betting: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    maxRequests: 50,
    enableTokenBucket: true,
    bucketSize: 10, // Allow burst of 10 bets
    refillRate: 50 / (15 * 60), // ~0.055 tokens per second
  },
  // Public pages API - 1000 requests per hour with generous burst
  public: {
    windowMs: 60 * 60 * 1000, // 1 hour
    maxRequests: 1000,
    enableTokenBucket: true,
    bucketSize: 100, // Allow burst of 100 requests
    refillRate: 1000 / (60 * 60), // ~0.28 tokens per second
  },
};

function defaultKeyGenerator(req: Request): string {
  // Try to get API key from various sources
  const apiKey = req.headers['x-api-key'] || 
                 req.headers['authorization']?.replace('Bearer ', '') ||
                 req.query.api_key as string ||
                 req.body?.api_key;

  if (apiKey) {
    return `api_key:${apiKey}`;
  }

  // Fall back to IP address if no API key
  const forwarded = req.headers['x-forwarded-for'] as string;
  const ip = forwarded ? forwarded.split(',')[0] : req.connection.remoteAddress;
  return `ip:${ip}`;
}

function defaultOnLimitReached(req: Request, res: Response): void {
  const keyType = req.rateLimit?.key?.startsWith('api_key:') ? 'API key' : 'IP address';
  res.status(429).json({
    error: 'Rate limit exceeded',
    message: `Too many requests from this ${keyType}. Please try again later.`,
    retryAfter: req.rateLimit?.resetTime ? Math.ceil((req.rateLimit.resetTime - Date.now()) / 1000) : 900,
    limit: req.rateLimit?.limit,
    remaining: 0,
    resetTime: req.rateLimit?.resetTime,
  });
}

export function createRateLimiter(config: RateLimitConfig) {
  const {
    windowMs,
    maxRequests,
    skipSuccessfulRequests = false,
    skipFailedRequests = false,
    keyGenerator = defaultKeyGenerator,
    onLimitReached = defaultOnLimitReached,
  } = config;

  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      // Skip rate limiting in development/preview environments and for auth endpoints
      const host = req.headers.host || '';
      const isDev = process.env.NODE_ENV !== 'production' || 
                   host.includes('localhost') || 
                   host.includes('.replit.app') ||
                   host.includes('replit.dev');
      const isAuth = req.url?.startsWith('/api/auth');

      if (isDev || isAuth) {
        console.log(`[rate-limiter] Bypassing rate limit for ${isAuth ? 'auth endpoint' : 'dev/preview environment'}: ${req.method} ${req.url} (host: ${host})`);
        return next();
      }

      const key = keyGenerator(req);
      
      // Get dynamic limit based on CPU load
      const cpuLoadFactor = cpuMonitor.getLoadFactor();
      const dynamicMaxRequests = Math.floor(maxRequests * cpuLoadFactor);
      
      // Get or increment the sliding window rate limit record atomically
      const record = await rateLimitStore.incrementSlidingWindow(key, windowMs);

      // Check if limit exceeded (using dynamic limit)
      if (record.count > dynamicMaxRequests) {
        // Add rate limit info to request for potential use in response
        req.rateLimit = {
          key,
          limit: dynamicMaxRequests,
          remaining: 0,
          resetTime: record.resetTime,
          windowStart: record.windowStart,
        };

        return onLimitReached(req, res);
      }

      const remaining = Math.max(0, dynamicMaxRequests - record.count);
      const oldestEntryAge = Date.now() - record.windowStart;
      const resetInSeconds = Math.ceil((windowMs - oldestEntryAge) / 1000);
      const cpuStats = cpuMonitor.getStats();

      // Add sliding window rate limit headers with CPU load information
      res.set({
        'X-RateLimit-Limit': dynamicMaxRequests.toString(),
        'X-RateLimit-Limit-Base': maxRequests.toString(),
        'X-RateLimit-Remaining': remaining.toString(),
        'X-RateLimit-Reset': Math.ceil(record.resetTime / 1000).toString(),
        'X-RateLimit-Window': windowMs.toString(),
        'X-RateLimit-Window-Type': 'sliding',
        'X-RateLimit-Reset-In': Math.max(0, resetInSeconds).toString(),
        'X-RateLimit-CPU-Usage': cpuStats.cpuUsage.toFixed(1),
        'X-RateLimit-Load-Factor': cpuStats.loadFactor.toFixed(2),
        'X-RateLimit-CPU-Status': cpuStats.status,
      });

      // Add rate limit info to request
      req.rateLimit = {
        key,
        limit: dynamicMaxRequests,
        remaining,
        resetTime: record.resetTime,
        windowStart: record.windowStart,
      };

      // Handle response tracking for skipSuccessfulRequests/skipFailedRequests
      if (skipSuccessfulRequests || skipFailedRequests) {
        const originalSend = res.send;
        const originalJson = res.json;
        
        const trackResponse = async () => {
          const shouldSkip = (skipSuccessfulRequests && res.statusCode < 400) ||
                            (skipFailedRequests && res.statusCode >= 400);
          
          if (shouldSkip) {
            try {
              // For sliding window, we need to remove the most recent entry
              const redisKey = rateLimitStore.getRedisKey(key);
              await rateLimitStore.redis.eval(
                `
                local key = KEYS[1]
                local entries = redis.call('ZREVRANGE', key, 0, 0)
                if #entries > 0 then
                  redis.call('ZREM', key, entries[1])
                end
                return redis.call('ZCARD', key)
                `,
                1,
                redisKey
              );
              
              // Update headers with new count
              const updatedRecord = await rateLimitStore.getSlidingWindow(key, windowMs);
              if (updatedRecord) {
                const currentLoadFactor = cpuMonitor.getLoadFactor();
                const currentDynamicMax = Math.floor(maxRequests * currentLoadFactor);
                const newRemaining = Math.max(0, currentDynamicMax - updatedRecord.count);
                res.set({
                  'X-RateLimit-Remaining': newRemaining.toString(),
                  'X-RateLimit-Limit': currentDynamicMax.toString(),
                });
              }
            } catch (error) {
              console.error('[redis] Error in sliding window response tracking:', error);
            }
          }
        };

        res.send = function(body) {
          trackResponse();
          return originalSend.call(this, body);
        };

        res.json = function(obj) {
          trackResponse();
          return originalJson.call(this, obj);
        };
      }

      next();
    } catch (error) {
      console.error('[redis] Sliding window rate limiter error:', error);
      // On Redis error, allow the request to proceed
      next();
    }
  };
}

// Pre-configured middleware instances
export const standardRateLimit = createRateLimiter(rateLimitConfigs.standard);
export const authRateLimit = createRateLimiter(rateLimitConfigs.auth);
export const adminRateLimit = createRateLimiter(rateLimitConfigs.admin);
export const bettingRateLimit = createRateLimiter(rateLimitConfigs.betting);
export const publicRateLimit = createRateLimiter(rateLimitConfigs.public);

// Utility function to get current sliding window rate limit status from Redis
export async function getRateLimitStatus(req: Request): Promise<any> {
  try {
    const key = req.rateLimit?.key || defaultKeyGenerator(req);
    
    // Get sliding window data for all common window sizes to provide comprehensive status
    const windowSizes = [15 * 60 * 1000, 60 * 60 * 1000]; // 15min, 1hour
    const windowData = [];
    
    for (const windowMs of windowSizes) {
      const record = await rateLimitStore.getSlidingWindow(key, windowMs);
      if (record) {
        const oldestEntryAge = Date.now() - record.windowStart;
        const resetInSeconds = Math.ceil((windowMs - oldestEntryAge) / 1000);
        
        windowData.push({
          windowSize: windowMs,
          windowSizeMinutes: windowMs / (60 * 1000),
          current: record.count,
          oldestEntryTimestamp: record.windowStart,
          oldestEntryAge: oldestEntryAge,
          resetInSeconds: Math.max(0, resetInSeconds),
        });
      }
    }
    
    return {
      key: key.startsWith('api_key:') ? `***${key.slice(-4)}` : key, // Mask API keys
      current: req.rateLimit?.remaining !== undefined ? 
        (req.rateLimit.limit - req.rateLimit.remaining) : 0,
      limit: req.rateLimit?.limit || 'N/A',
      remaining: req.rateLimit?.remaining || 'N/A',
      resetTime: req.rateLimit?.resetTime || 'N/A',
      windowStart: req.rateLimit?.windowStart || 'N/A',
      windowType: 'sliding',
      windowData,
      redis: {
        connected: await rateLimitStore.ping(),
      }
    };
  } catch (error) {
    console.error('[redis] Error getting sliding window rate limit status:', error);
    return {
      key: 'error',
      current: 0,
      limit: 'N/A',
      remaining: 'N/A',
      resetTime: 'N/A',
      windowStart: 'N/A',
      windowType: 'sliding',
      windowData: [],
      redis: {
        connected: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      }
    };
  }
}

// Get overall rate limiting statistics from Redis with CPU monitoring
export async function getRateLimitStats(): Promise<any> {
  try {
    const stats = await rateLimitStore.getStats();
    const allKeys = await rateLimitStore.getAllKeys();
    const cpuStats = cpuMonitor.getStats();
    
    return {
      totalActiveKeys: stats.totalKeys,
      totalRequests: stats.totalRequests,
      averageRequestsPerKey: stats.totalKeys > 0 ? Math.round(stats.totalRequests / stats.totalKeys) : 0,
      redisConnected: await rateLimitStore.ping(),
      sampleKeys: allKeys.slice(0, 5).map(key => 
        key.startsWith('api_key:') ? `***${key.slice(-4)}` : key
      ),
      cpuMonitoring: {
        currentUsage: cpuStats.cpuUsage,
        loadFactor: cpuStats.loadFactor,
        status: cpuStats.status,
        lastUpdate: new Date(cpuStats.lastUpdate).toISOString(),
        thresholds: {
          high: 70,
          low: 30,
          reductionFactor: 0.5,
        },
      },
    };
  } catch (error) {
    console.error('[redis] Error getting rate limit stats:', error);
    return {
      totalActiveKeys: 0,
      totalRequests: 0,
      averageRequestsPerKey: 0,
      redisConnected: false,
      cpuMonitoring: {
        currentUsage: 0,
        loadFactor: 1.0,
        status: 'error',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

// Cleanup function for graceful shutdown
export async function cleanupRateLimit(): Promise<void> {
  await rateLimitStore.destroy();
}

// Export Prometheus metrics functions
export function getPrometheusMetrics(): string {
  return metrics.getPrometheusMetrics();
}

export function resetMetrics(): void {
  metrics.reset();
}

// Extend Express Request interface
declare global {
  namespace Express {
    interface Request {
      rateLimit?: {
        key: string;
        limit: number;
        remaining: number;
        resetTime: number;
        windowStart: number;
      };
    }
  }
}