import { Router } from 'express';
import { CacheManager, generateCacheKey } from '../cache';
import { storage } from '../storage';
// Authentication middleware - check if user is authenticated
const isAuthenticated = (req: any, res: any, next: any) => {
  if (req.isAuthenticated()) {
    return next();
  }
  return res.status(401).json({ message: "Unauthorized" });
};

const router = Router();

// Enhanced surebet endpoint with caching and regional sharding
router.get('/api/get_surebets', isAuthenticated, async (req: any, res) => {
  try {
    const { 
      sport, 
      country, 
      bookmaker, 
      minROI = 0, 
      maxROI = 100, 
      limit = 50, 
      page = 1 
    } = req.query;

    // Determine region for sharding
    const region = CacheManager.getRegionFromParams({ country, sport, bookmaker });
    
    // Generate cache key with regional sharding
    const cacheKey = generateCacheKey('surebets', {
      sport, country, bookmaker, minROI, maxROI, limit, page, region
    }, region);

    // Try to get from cache first
    let cachedData = await CacheManager.get(cacheKey);
    let cacheStatus = 'HIT';

    if (!cachedData) {
      cacheStatus = 'MISS';
      
      // Fetch from database with filters
      const opportunities = await storage.getOpportunities({
        sport,
        country,
        bookmaker,
        minROI: parseFloat(minROI),
        maxROI: parseFloat(maxROI),
        limit: parseInt(limit),
        offset: (parseInt(page) - 1) * parseInt(limit),
        region,
      });

      // Transform data for response
      cachedData = {
        opportunities: opportunities.map((opp: any) => ({
          id: opp.id,
          sport: opp.sport,
          event: opp.eventName,
          market: opp.market,
          roi: opp.roi,
          totalStake: opp.totalStake,
          expectedProfit: opp.expectedProfit,
          bookmakers: opp.bookmakers || [],
          createdAt: opp.createdAt,
          expiresAt: opp.expiresAt,
          region: region,
        })),
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: opportunities.length,
          hasMore: opportunities.length === parseInt(limit),
        },
        metadata: {
          region,
          lastUpdate: new Date().toISOString(),
          filters: { sport, country, bookmaker, minROI, maxROI },
        },
      };

      // Cache for 5 seconds as specified
      await CacheManager.set(cacheKey, cachedData, 5);
    }

    // Add cache status header
    res.set('X-Cache-Status', cacheStatus);
    res.set('X-Cache-Region', region);
    res.set('X-Cache-Key', cacheKey.split(':')[0]); // Don't expose full key

    res.json(cachedData);
  } catch (error) {
    console.error('Error fetching surebets:', error);
    res.status(500).json({ 
      error: 'Failed to fetch arbitrage opportunities',
      message: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString(),
    });
  }
});

// Real-time surebet updates via WebSocket endpoint
router.get('/api/get_surebets/stream', isAuthenticated, async (req: any, res) => {
  // Set up Server-Sent Events
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
    'Access-Control-Allow-Origin': '*',
  });

  const userId = req.user?.claims?.sub;
  const { sport, country, minROI = 0 } = req.query;

  // Send initial data
  try {
    const initialData = await storage.getOpportunities({
      sport,
      country,
      minROI: parseFloat(minROI),
      limit: 10,
    });

    res.write(`data: ${JSON.stringify({
      type: 'initial',
      opportunities: initialData,
      timestamp: new Date().toISOString(),
    })}\n\n`);
  } catch (error) {
    res.write(`data: ${JSON.stringify({
      type: 'error',
      message: 'Failed to fetch initial data',
      timestamp: new Date().toISOString(),
    })}\n\n`);
  }

  // Set up periodic updates every 5 seconds
  const updateInterval = setInterval(async () => {
    try {
      const liveData = await storage.getOpportunities({
        sport,
        country,
        minROI: parseFloat(minROI),
        limit: 10,
        isLive: true,
      });

      res.write(`data: ${JSON.stringify({
        type: 'update',
        opportunities: liveData,
        timestamp: new Date().toISOString(),
        count: liveData.length,
      })}\n\n`);
    } catch (error) {
      res.write(`data: ${JSON.stringify({
        type: 'error',
        message: 'Failed to fetch live updates',
        timestamp: new Date().toISOString(),
      })}\n\n`);
    }
  }, 5000);

  // Clean up on client disconnect
  req.on('close', () => {
    clearInterval(updateInterval);
    console.log(`SSE connection closed for user ${userId}`);
  });

  req.on('error', (error: Error) => {
    clearInterval(updateInterval);
    console.error('SSE connection error:', error);
  });
});

// Surebet details with enhanced data
router.get('/api/get_surebets/:id', isAuthenticated, async (req, res) => {
  try {
    const { id } = req.params;
    const cacheKey = generateCacheKey('surebet-detail', { id });

    let opportunity = await CacheManager.get(cacheKey);
    let cacheStatus = 'HIT';

    if (!opportunity) {
      cacheStatus = 'MISS';
      opportunity = await storage.getOpportunity(id);
      
      if (!opportunity) {
        return res.status(404).json({ 
          error: 'Opportunity not found',
          id,
          timestamp: new Date().toISOString(),
        });
      }

      // Enhance with real-time data
      const enhancedOpportunity = {
        ...opportunity,
        bookmakerDetails: await Promise.all(
          (opportunity.bookmakers || []).map(async (bm: any) => {
            const bookmakerInfo = await storage.getBookmaker(bm.bookmakerId);
            return {
              ...bm,
              name: bookmakerInfo?.name,
              logo: bookmakerInfo?.logoUrl,
              country: bookmakerInfo?.country,
              betUrl: bookmakerInfo?.betUrlTemplate?.replace('{selection}', bm.selectionId),
            };
          })
        ),
        marketAnalysis: {
          averageOdds: opportunity.bookmakers?.reduce((sum: number, bm: any) => sum + bm.odds, 0) / (opportunity.bookmakers?.length || 1),
          oddsSpread: Math.max(...(opportunity.bookmakers?.map((bm: any) => bm.odds) || [0])) - 
                     Math.min(...(opportunity.bookmakers?.map((bm: any) => bm.odds) || [0])),
          marketDepth: opportunity.bookmakers?.length || 0,
        },
        riskFactors: {
          timeToExpiry: opportunity.expiresAt ? new Date(opportunity.expiresAt).getTime() - Date.now() : null,
          volatility: 'medium', // Could be calculated based on historical data
          liquidityScore: Math.min(100, (opportunity.bookmakers?.length || 0) * 20),
        },
      };

      await CacheManager.set(cacheKey, enhancedOpportunity, 10);
      opportunity = enhancedOpportunity;
    }

    res.set('X-Cache-Status', cacheStatus);
    res.json(opportunity);
  } catch (error) {
    console.error('Error fetching surebet details:', error);
    res.status(500).json({ 
      error: 'Failed to fetch opportunity details',
      message: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString(),
    });
  }
});

export { router as surebetsRouter };