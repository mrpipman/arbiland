import type { Request, Response } from 'express';
import { storage } from '../../../../server/storage';

// Import Redis for edge caching
let redis: any;
try {
  redis = require('../../../../server/middleware/rate-limiter').redis;
} catch (error) {
  console.warn('Redis not available for edge caching:', error);
  redis = null;
}

export default async function handler(req: Request, res: Response) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const startTime = performance.now();
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const sport = req.query.sport as string;
    const league = req.query.league as string;
    const minProfit = req.query.minProfit ? parseFloat(req.query.minProfit as string) : undefined;
    const region = req.query.region as string;
    const continent = req.query.continent as string;

    // Determine region/continent from request headers or query params
    const userRegion = region || req.headers['cf-ipcountry'] || req.headers['x-user-region'] || 'global';
    const userContinent = continent || req.headers['cf-continent'] || req.headers['x-user-continent'] || 'global';

    // Generate sharded cache key with regional distribution
    const filterKey = `${sport || 'all'}:${league || 'all'}:${minProfit || '0'}:${page}:${limit}`;
    const regionShardKey = `surebets:${filterKey}:region:${userRegion}`;
    const continentShardKey = `surebets:${filterKey}:continent:${userContinent}`;
    const globalShardKey = `surebets:${filterKey}:global`;

    // Priority order: region -> continent -> global
    const cacheKeys = [regionShardKey, continentShardKey, globalShardKey];

    let cachedData = null;
    let cacheStatus = 'MISS';
    let usedCacheKey = null;

    // Try cache keys in priority order if Redis is available
    if (redis) {
      for (const cacheKey of cacheKeys) {
        try {
          const cached = await redis.get(cacheKey);
          if (cached) {
            cachedData = JSON.parse(cached);
            cacheStatus = cacheKey === regionShardKey ? 'HIT-REGION' : 
                         cacheKey === continentShardKey ? 'HIT-CONTINENT' : 'HIT-GLOBAL';
            usedCacheKey = cacheKey;
            break;
          }
        } catch (cacheError) {
          console.warn(`Cache read error for ${cacheKey}:`, cacheError);
        }
      }
    }

    if (cachedData) {
      const processingTime = performance.now() - startTime;
      res.set({
        'X-Cache-Status': cacheStatus,
        'X-Cache-Key': usedCacheKey,
        'X-Cache-TTL': '5',
        'X-Processing-Time': `${processingTime.toFixed(2)}ms`,
        'X-Region': userRegion,
        'X-Continent': userContinent,
        'X-Shard-Strategy': 'edge-regional'
      });
      return res.json(cachedData);
    }

    // Fallback to origin: fetch fresh data
    let allSureBets;
    let fallbackUsed = false;

    try {
      // Calculate pagination
      const offset = (page - 1) * limit;
      
      // Get all surebets with filtering
      allSureBets = await storage.getSureBetsWithDetails();
    } catch (storageError) {
      // Automatic fallback to backup data
      console.warn("Primary storage failed, using fallback:", storageError);
      fallbackUsed = true;
      
      // Generate fallback SureBets data
      allSureBets = [
        {
          id: Date.now(),
          marketId: 1,
          expectedProfit: 2.45,
          market: {
            sport: sport || "Football",
            league: league || "Premier League",
            eventName: "Fallback Event",
            startTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
          },
          legs: [
            {
              bookmaker: "Bet365",
              selection: "Home Win",
              odds: 2.10,
              stake: 47.62
            },
            {
              bookmaker: "William Hill", 
              selection: "Away Win",
              odds: 4.50,
              stake: 22.22
            }
          ]
        }
      ];
    }
    
    // Apply filters
    let filteredSureBets = allSureBets;
    
    if (sport) {
      filteredSureBets = filteredSureBets.filter(sb => sb.market.sport === sport);
    }
    
    if (league) {
      filteredSureBets = filteredSureBets.filter(sb => sb.market.league === league);
    }
    
    if (minProfit !== undefined) {
      filteredSureBets = filteredSureBets.filter(sb => sb.expectedProfit >= minProfit);
    }

    // Apply pagination
    const totalCount = filteredSureBets.length;
    const offset = (page - 1) * limit;
    const paginatedSureBets = filteredSureBets.slice(offset, offset + limit);
    
    // Calculate pagination metadata
    const totalPages = Math.ceil(totalCount / limit);
    const hasNextPage = page < totalPages;
    const hasPrevPage = page > 1;

    const response = {
      surebets: paginatedSureBets,
      pagination: {
        currentPage: page,
        totalPages,
        totalCount,
        limit,
        hasNextPage,
        hasPrevPage,
        nextPage: hasNextPage ? page + 1 : null,
        prevPage: hasPrevPage ? page - 1 : null,
      },
      filters: {
        sport,
        league,
        minProfit,
      },
      metadata: {
        region: userRegion,
        continent: userContinent,
        fallbackUsed,
        timestamp: new Date().toISOString(),
        shardStrategy: 'edge-regional',
        cacheTTL: 5
      }
    };

    // Cache the response in multiple shards with 5s TTL if Redis is available
    if (redis) {
      const cachePromises = [
        // Primary regional cache
        redis.setex(regionShardKey, 5, JSON.stringify(response)),
        // Secondary continent cache (longer TTL for backup)
        redis.setex(continentShardKey, 10, JSON.stringify(response)),
        // Global cache (longest TTL for ultimate fallback)
        redis.setex(globalShardKey, 15, JSON.stringify(response))
      ];
      
      // Execute cache writes in parallel, don't await to avoid blocking response
      Promise.allSettled(cachePromises).then(results => {
        const failed = results.filter(r => r.status === 'rejected').length;
        if (failed > 0) {
          console.warn(`Cache write failed for ${failed}/${results.length} shards`);
        }
      });
    }

    const processingTime = performance.now() - startTime;

    res.set({
      'X-Cache-Status': fallbackUsed ? 'MISS-FALLBACK' : 'MISS-ORIGIN',
      'X-Cache-Key': regionShardKey,
      'X-Cache-TTL': '5',
      'X-Processing-Time': `${processingTime.toFixed(2)}ms`,
      'X-Region': userRegion,
      'X-Continent': userContinent,
      'X-Shard-Strategy': 'edge-regional',
      'X-Fallback-Used': fallbackUsed.toString(),
      'X-Cache-Shards': redis ? '3' : '0' // region, continent, global or none if Redis unavailable
    });

    res.json(response);
  } catch (error: any) {
    console.error('Error fetching surebets:', error);
    
    // Ultimate fallback with cached error response
    const errorResponse = {
      error: "Service temporarily unavailable",
      surebets: [],
      fallback: true,
      message: "Please try again in a few moments",
      metadata: {
        region: req.headers['cf-ipcountry'] || 'global',
        continent: req.headers['cf-continent'] || 'global',
        fallbackUsed: true,
        timestamp: new Date().toISOString(),
        shardStrategy: 'edge-regional',
        cacheTTL: 5
      }
    };
    
    res.set({
      'X-Cache-Status': 'ERROR-FALLBACK',
      'X-Cache-TTL': '5',
      'X-Error-Handled': 'true'
    });
    
    res.status(503).json(errorResponse);
  }
}