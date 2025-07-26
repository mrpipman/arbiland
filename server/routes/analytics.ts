
import { Router, Request, Response } from 'express';
import { db } from '../db';
import { sql } from 'drizzle-orm';

const router = Router();

interface AnalyticsQuery {
  range?: string;
  userId?: string;
  sport?: string;
  bookmaker?: string;
}

function getDateRange(range: string = '30d'): Date {
  const now = new Date();
  switch (range) {
    case '7d':
      return new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    case '30d':
      return new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    case '90d':
      return new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
    case '1y':
      return new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
    default:
      return new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  }
}

// GET /api/analytics/metrics - Overall analytics metrics
router.get('/metrics', async (req: Request, res: Response) => {
  try {
    const { range = '30d' } = req.query as AnalyticsQuery;
    const fromDate = getDateRange(range);

    const metricsQuery = sql`
      WITH opportunity_stats AS (
        SELECT 
          COUNT(*) as total_opportunities,
          AVG(profit) as avg_profit,
          AVG(roi) as avg_roi,
          SUM(CASE WHEN profit > 0 THEN 1 ELSE 0 END) as winning_opportunities,
          COUNT(*) as total_count
        FROM opportunities 
        WHERE created_at >= ${fromDate}
      ),
      bet_stats AS (
        SELECT 
          COUNT(*) as total_bets,
          SUM(CASE WHEN status = 'won' THEN potential_return - stake ELSE 0 END) as total_profit,
          SUM(CASE WHEN status = 'won' THEN 1 ELSE 0 END) as winning_bets
        FROM bets 
        WHERE placed_at >= ${fromDate}
      ),
      top_sport AS (
        SELECT sport
        FROM opportunities o
        JOIN events e ON o.event_id = e.id
        WHERE o.created_at >= ${fromDate}
        GROUP BY sport
        ORDER BY AVG(o.roi) DESC
        LIMIT 1
      ),
      top_bookmaker AS (
        SELECT bookmaker
        FROM opportunities o
        JOIN bookmaker_odds bo ON o.id = bo.opportunity_id
        WHERE o.created_at >= ${fromDate}
        GROUP BY bookmaker
        ORDER BY AVG(o.roi) DESC
        LIMIT 1
      )
      SELECT 
        os.total_opportunities,
        os.avg_roi,
        bs.total_profit,
        CASE 
          WHEN bs.total_bets > 0 THEN (bs.winning_bets::float / bs.total_bets * 100)
          ELSE 0 
        END as win_rate,
        ts.sport as best_sport,
        tb.bookmaker as best_bookmaker
      FROM opportunity_stats os
      CROSS JOIN bet_stats bs
      CROSS JOIN top_sport ts
      CROSS JOIN top_bookmaker tb
    `;

    const result = await db.execute(metricsQuery);
    const metrics = result.rows[0];

    res.json({
      totalOpportunities: parseInt(metrics.total_opportunities) || 0,
      avgROI: parseFloat(metrics.avg_roi) || 0,
      totalProfit: parseFloat(metrics.total_profit) || 0,
      winRate: parseFloat(metrics.win_rate) || 0,
      bestSport: metrics.best_sport || 'N/A',
      bestBookmaker: metrics.best_bookmaker || 'N/A'
    });
  } catch (error) {
    console.error('Analytics metrics error:', error);
    res.status(500).json({ error: 'Failed to fetch analytics metrics' });
  }
});

// GET /api/analytics/roi-heatmap - ROI heatmap data
router.get('/roi-heatmap', async (req: Request, res: Response) => {
  try {
    const { range = '30d' } = req.query as AnalyticsQuery;
    const fromDate = getDateRange(range);

    const heatmapQuery = sql`
      SELECT 
        e.sport,
        bo.bookmaker,
        AVG(o.roi) as roi,
        COUNT(o.id) as opportunities,
        AVG(o.profit) as profit,
        STDDEV(o.roi) as volatility
      FROM opportunities o
      JOIN events e ON o.event_id = e.id
      JOIN bookmaker_odds bo ON o.id = bo.opportunity_id
      WHERE o.created_at >= ${fromDate}
        AND o.roi > 0
      GROUP BY e.sport, bo.bookmaker
      HAVING COUNT(o.id) >= 3
      ORDER BY AVG(o.roi) DESC
      LIMIT 50
    `;

    const result = await db.execute(heatmapQuery);
    
    const heatmapData = result.rows.map(row => ({
      sport: row.sport,
      bookmaker: row.bookmaker,
      roi: parseFloat(row.roi) || 0,
      opportunities: parseInt(row.opportunities) || 0,
      profit: parseFloat(row.profit) || 0,
      volatility: parseFloat(row.volatility) || 0
    }));

    res.json(heatmapData);
  } catch (error) {
    console.error('ROI heatmap error:', error);
    res.status(500).json({ error: 'Failed to fetch ROI heatmap data' });
  }
});

// GET /api/analytics/time-series - Time series data
router.get('/time-series', async (req: Request, res: Response) => {
  try {
    const { range = '30d' } = req.query as AnalyticsQuery;
    const fromDate = getDateRange(range);

    const timeSeriesQuery = sql`
      SELECT 
        DATE(created_at) as date,
        AVG(roi) as roi,
        AVG(profit) as profit,
        COUNT(*) as opportunities
      FROM opportunities
      WHERE created_at >= ${fromDate}
        AND roi > 0
      GROUP BY DATE(created_at)
      ORDER BY DATE(created_at)
    `;

    const result = await db.execute(timeSeriesQuery);
    
    const timeSeriesData = result.rows.map(row => ({
      date: row.date,
      roi: parseFloat(row.roi) || 0,
      profit: parseFloat(row.profit) || 0,
      opportunities: parseInt(row.opportunities) || 0
    }));

    res.json(timeSeriesData);
  } catch (error) {
    console.error('Time series error:', error);
    res.status(500).json({ error: 'Failed to fetch time series data' });
  }
});

// GET /api/analytics/sports - Sport performance analysis
router.get('/sports', async (req: Request, res: Response) => {
  try {
    const { range = '30d' } = req.query as AnalyticsQuery;
    const fromDate = getDateRange(range);

    const sportsQuery = sql`
      SELECT 
        e.sport,
        AVG(o.roi) as roi,
        COUNT(o.id) as opportunities,
        SUM(o.total_stake) as volume
      FROM opportunities o
      JOIN events e ON o.event_id = e.id
      WHERE o.created_at >= ${fromDate}
        AND o.roi > 0
      GROUP BY e.sport
      HAVING COUNT(o.id) >= 5
      ORDER BY AVG(o.roi) DESC
    `;

    const result = await db.execute(sportsQuery);
    
    const sportsData = result.rows.map(row => ({
      sport: row.sport,
      roi: parseFloat(row.roi) || 0,
      opportunities: parseInt(row.opportunities) || 0,
      volume: parseFloat(row.volume) || 0
    }));

    res.json(sportsData);
  } catch (error) {
    console.error('Sports analysis error:', error);
    res.status(500).json({ error: 'Failed to fetch sports analysis data' });
  }
});

// GET /api/analytics/geographic - Geographic performance analysis
router.get('/geographic', async (req: Request, res: Response) => {
  try {
    const { range = '30d' } = req.query as AnalyticsQuery;
    const fromDate = getDateRange(range);

    const geoQuery = sql`
      SELECT 
        u.country,
        AVG(us.roi) as avg_roi,
        COUNT(DISTINCT u.id) as user_count,
        SUM(us.total_profit) as total_profit
      FROM users u
      JOIN user_stats us ON u.id = us.user_id
      WHERE us.date >= ${fromDate}
        AND u.country IS NOT NULL
      GROUP BY u.country
      HAVING COUNT(DISTINCT u.id) >= 2
      ORDER BY AVG(us.roi) DESC
      LIMIT 20
    `;

    const result = await db.execute(geoQuery);
    
    const geoData = result.rows.map(row => ({
      country: row.country,
      avgROI: parseFloat(row.avg_roi) || 0,
      userCount: parseInt(row.user_count) || 0,
      totalProfit: parseFloat(row.total_profit) || 0
    }));

    res.json(geoData);
  } catch (error) {
    console.error('Geographic analysis error:', error);
    res.status(500).json({ error: 'Failed to fetch geographic analysis data' });
  }
});

// GET /api/analytics/bookmaker-performance - Bookmaker performance analysis
router.get('/bookmaker-performance', async (req: Request, res: Response) => {
  try {
    const { range = '30d' } = req.query as AnalyticsQuery;
    const fromDate = getDateRange(range);

    const bookmakerQuery = sql`
      SELECT 
        bo.bookmaker,
        AVG(o.roi) as avg_roi,
        COUNT(o.id) as opportunities,
        AVG(o.profit) as avg_profit,
        STDDEV(o.roi) as volatility,
        COUNT(DISTINCT e.sport) as sports_covered
      FROM opportunities o
      JOIN events e ON o.event_id = e.id
      JOIN bookmaker_odds bo ON o.id = bo.opportunity_id
      WHERE o.created_at >= ${fromDate}
        AND o.roi > 0
      GROUP BY bo.bookmaker
      HAVING COUNT(o.id) >= 5
      ORDER BY AVG(o.roi) DESC
    `;

    const result = await db.execute(bookmakerQuery);
    
    const bookmakerData = result.rows.map(row => ({
      bookmaker: row.bookmaker,
      avgROI: parseFloat(row.avg_roi) || 0,
      opportunities: parseInt(row.opportunities) || 0,
      avgProfit: parseFloat(row.avg_profit) || 0,
      volatility: parseFloat(row.volatility) || 0,
      sportsCovered: parseInt(row.sports_covered) || 0
    }));

    res.json(bookmakerData);
  } catch (error) {
    console.error('Bookmaker performance error:', error);
    res.status(500).json({ error: 'Failed to fetch bookmaker performance data' });
  }
});

// GET /api/analytics/user-performance - User performance analysis (requires admin)
router.get('/user-performance', async (req: Request, res: Response) => {
  try {
    const { range = '30d' } = req.query as AnalyticsQuery;
    const fromDate = getDateRange(range);

    const userQuery = sql`
      SELECT 
        u.plan,
        u.country,
        AVG(us.roi) as avg_roi,
        AVG(us.total_profit) as avg_profit,
        AVG(us.active_bookmakers) as avg_bookmakers,
        AVG(us.opportunities_found) as avg_opportunities,
        COUNT(*) as user_count
      FROM users u
      JOIN user_stats us ON u.id = us.user_id
      WHERE us.date >= ${fromDate}
      GROUP BY u.plan, u.country
      HAVING COUNT(*) >= 3
      ORDER BY AVG(us.roi) DESC
    `;

    const result = await db.execute(userQuery);
    
    const userData = result.rows.map(row => ({
      plan: row.plan,
      country: row.country,
      avgROI: parseFloat(row.avg_roi) || 0,
      avgProfit: parseFloat(row.avg_profit) || 0,
      avgBookmakers: parseFloat(row.avg_bookmakers) || 0,
      avgOpportunities: parseFloat(row.avg_opportunities) || 0,
      userCount: parseInt(row.user_count) || 0
    }));

    res.json(userData);
  } catch (error) {
    console.error('User performance error:', error);
    res.status(500).json({ error: 'Failed to fetch user performance data' });
  }
});

// POST /api/analytics/export - Export analytics report
router.post('/export', async (req: Request, res: Response) => {
  try {
    const { range = '30d', format = 'json' } = req.body;
    const fromDate = getDateRange(range);

    // Fetch comprehensive analytics data
    const exportQuery = sql`
      SELECT 
        o.id,
        o.created_at,
        o.roi,
        o.profit,
        o.total_stake,
        e.sport,
        e.league,
        e.home_team,
        e.away_team,
        bo.bookmaker,
        bo.odds as bookmaker_odds
      FROM opportunities o
      JOIN events e ON o.event_id = e.id
      JOIN bookmaker_odds bo ON o.id = bo.opportunity_id
      WHERE o.created_at >= ${fromDate}
      ORDER BY o.created_at DESC
    `;

    const result = await db.execute(exportQuery);
    
    const exportData = result.rows.map(row => ({
      id: row.id,
      createdAt: row.created_at,
      roi: parseFloat(row.roi) || 0,
      profit: parseFloat(row.profit) || 0,
      totalStake: parseFloat(row.total_stake) || 0,
      sport: row.sport,
      league: row.league,
      homeTeam: row.home_team,
      awayTeam: row.away_team,
      bookmaker: row.bookmaker,
      odds: parseFloat(row.bookmaker_odds) || 0
    }));

    if (format === 'csv') {
      // Convert to CSV format
      const headers = Object.keys(exportData[0] || {});
      const csvContent = [
        headers.join(','),
        ...exportData.map(row => headers.map(header => row[header]).join(','))
      ].join('\n');

      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', `attachment; filename="analytics-${range}-${Date.now()}.csv"`);
      res.send(csvContent);
    } else {
      res.json({
        metadata: {
          exportDate: new Date().toISOString(),
          range,
          totalRecords: exportData.length
        },
        data: exportData
      });
    }
  } catch (error) {
    console.error('Export error:', error);
    res.status(500).json({ error: 'Failed to export analytics data' });
  }
});

export default router;
