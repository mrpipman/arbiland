import Redis from 'redis';
import { createHash } from 'crypto';

// Redis connection setup
const redis = Redis.createClient({
  url: process.env.REDIS_URL || 'redis://localhost:6379',
});

redis.on('error', (err) => console.log('Redis Client Error', err));
redis.on('connect', () => console.log('Connected to Redis'));

let isConnected = false;

export async function connectRedis() {
  if (!isConnected) {
    await redis.connect();
    isConnected = true;
  }
}

// Cache key generation based on region sharding
export function generateCacheKey(endpoint: string, params: Record<string, any>, region?: string): string {
  const paramsString = JSON.stringify(params);
  const hash = createHash('md5').update(paramsString).digest('hex');
  const regionPrefix = region ? `${region}:` : '';
  return `${regionPrefix}${endpoint}:${hash}`;
}

// Cache operations
export class CacheManager {
  static async get<T>(key: string): Promise<T | null> {
    try {
      await connectRedis();
      const cached = await redis.get(key);
      return cached ? JSON.parse(cached) : null;
    } catch (error) {
      console.error('Cache get error:', error);
      return null;
    }
  }

  static async set(key: string, data: any, ttl: number = 300): Promise<void> {
    try {
      await connectRedis();
      await redis.setEx(key, ttl, JSON.stringify(data));
    } catch (error) {
      console.error('Cache set error:', error);
    }
  }

  static async del(key: string): Promise<void> {
    try {
      await connectRedis();
      await redis.del(key);
    } catch (error) {
      console.error('Cache delete error:', error);
    }
  }

  static async invalidatePattern(pattern: string): Promise<void> {
    try {
      await connectRedis();
      const keys = await redis.keys(pattern);
      if (keys.length > 0) {
        await redis.del(keys);
      }
    } catch (error) {
      console.error('Cache invalidate error:', error);
    }
  }

  // Regional sharding for odds data
  static getRegionFromParams(params: any): string {
    const { country, sport, bookmaker } = params;
    
    // Simple region mapping - can be made more sophisticated
    const regions = {
      'US': ['US', 'CA'],
      'EU': ['GB', 'DE', 'FR', 'IT', 'ES'],
      'ASIA': ['JP', 'KR', 'CN', 'IN'],
    };

    for (const [region, countries] of Object.entries(regions)) {
      if (countries.includes(country)) {
        return region;
      }
    }
    
    return 'GLOBAL';
  }
}

export { redis };