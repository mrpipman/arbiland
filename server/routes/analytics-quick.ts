
import { Router, Request, Response } from 'express';
import { db } from '../db';
import { sql } from 'drizzle-orm';

const router = Router();

// GET /api/analytics/quick/opportunities - Active opportunities count with trend
router.get('/opportunities', async (req: Request, res: Response) => {
  try {
    const now = new Date();
    const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    const opportunitiesQuery = sql`
      WITH current_count AS (
        SELECT COUNT(*) as count
        FROM opportunities
        WHERE created_at >= CURRENT_DATE
          AND status = 'active'
      ),
      yesterday_count AS (
        SELECT COUNT(*) as count
        FROM opportunities
        WHERE created_at >= ${yesterday}
          AND created_at < CURRENT_DATE
          AND status = 'active'
      ),
      sparkline AS (
        SELECT 
          EXTRACT(HOUR FROM created_at) as hour,
          COUNT(*) as count
        FROM opportunities
        WHERE created_at >= CURRENT_DATE
          AND status = 'active'
        GROUP BY EXTRACT(HOUR FROM created_at)
        ORDER BY hour
      )
      SELECT 
        cc.count as current_count,
        yc.count as yesterday_count,
        ARRAY_AGG(s.count ORDER BY s.hour) as sparkline_data
      FROM current_count cc
      CROSS JOIN yesterday_count yc
      LEFT JOIN sparkline s ON true
      GROUP BY cc.count, yc.count
    `;

    const result = await db.execute(opportunitiesQuery);
    const data = result.rows[0];

    const currentCount = parseInt(data.current_count) || 0;
    const yesterdayCount = parseInt(data.yesterday_count) || 0;
    const change = yesterdayCount > 0 ? ((currentCount - yesterdayCount) / yesterdayCount) * 100 : 0;

    const sparklineData = (data.sparkline_data || []).map((count: number, index: number) => ({
      x: index,
      y: count
    }));

    res.json({
      value: currentCount.toLocaleString(),
      change,
      trend: change > 0 ? 'up' : change < 0 ? 'down' : 'neutral',
      sparklineData
    });
  } catch (error) {
    console.error('Quick opportunities error:', error);
    res.status(500).json({ error: 'Failed to fetch opportunities data' });
  }
});

// GET /api/analytics/quick/roi - Average ROI with trend
router.get('/roi', async (req: Request, res: Response) => {
  try {
    const roiQuery = sql`
      WITH current_roi AS (
        SELECT AVG(roi) as avg_roi
        FROM opportunities
        WHERE created_at >= CURRENT_DATE
          AND roi > 0
      ),
      yesterday_roi AS (
        SELECT AVG(roi) as avg_roi
        FROM opportunities
        WHERE created_at >= CURRENT_DATE - INTERVAL '1 day'
          AND created_at < CURRENT_DATE
          AND roi > 0
      )
      SELECT 
        cr.avg_roi as current_roi,
        yr.avg_roi as yesterday_roi
      FROM current_roi cr
      CROSS JOIN yesterday_roi yr
    `;

    const result = await db.execute(roiQuery);
    const data = result.rows[0];

    const currentROI = parseFloat(data.current_roi) || 0;
    const yesterdayROI = parseFloat(data.yesterday_roi) || 0;
    const change = yesterdayROI > 0 ? ((currentROI - yesterdayROI) / yesterdayROI) * 100 : 0;

    res.json({
      value: `${currentROI.toFixed(2)}%`,
      change,
      trend: change > 0 ? 'up' : change < 0 ? 'down' : 'neutral'
    });
  } catch (error) {
    console.error('Quick ROI error:', error);
    res.status(500).json({ error: 'Failed to fetch ROI data' });
  }
});

// GET /api/analytics/quick/profit - Today's profit with trend
router.get('/profit', async (req: Request, res: Response) => {
  try {
    const profitQuery = sql`
      WITH current_profit AS (
        SELECT COALESCE(SUM(potential_return - stake), 0) as total_profit
        FROM bets
        WHERE placed_at >= CURRENT_DATE
          AND status = 'won'
      ),
      yesterday_profit AS (
        SELECT COALESCE(SUM(potential_return - stake), 0) as total_profit
        FROM bets
        WHERE placed_at >= CURRENT_DATE - INTERVAL '1 day'
          AND placed_at < CURRENT_DATE
          AND status = 'won'
      )
      SELECT 
        cp.total_profit as current_profit,
        yp.total_profit as yesterday_profit
      FROM current_profit cp
      CROSS JOIN yesterday_profit yp
    `;

    const result = await db.execute(profitQuery);
    const data = result.rows[0];

    const currentProfit = parseFloat(data.current_profit) || 0;
    const yesterdayProfit = parseFloat(data.yesterday_profit) || 0;
    const change = yesterdayProfit > 0 ? ((currentProfit - yesterdayProfit) / yesterdayProfit) * 100 : 0;

    res.json({
      value: `$${currentProfit.toLocaleString()}`,
      change,
      trend: change > 0 ? 'up' : change < 0 ? 'down' : 'neutral'
    });
  } catch (error) {
    console.error('Quick profit error:', error);
    res.status(500).json({ error: 'Failed to fetch profit data' });
  }
});

// GET /api/analytics/quick/success-rate - Success rate with trend
router.get('/success-rate', async (req: Request, res: Response) => {
  try {
    const successQuery = sql`
      WITH current_success AS (
        SELECT 
          COUNT(*) as total_bets,
          SUM(CASE WHEN status = 'won' THEN 1 ELSE 0 END) as won_bets
        FROM bets
        WHERE placed_at >= CURRENT_DATE
      ),
      yesterday_success AS (
        SELECT 
          COUNT(*) as total_bets,
          SUM(CASE WHEN status = 'won' THEN 1 ELSE 0 END) as won_bets
        FROM bets
        WHERE placed_at >= CURRENT_DATE - INTERVAL '1 day'
          AND placed_at < CURRENT_DATE
      )
      SELECT 
        CASE 
          WHEN cs.total_bets > 0 THEN (cs.won_bets::float / cs.total_bets * 100)
          ELSE 0 
        END as current_rate,
        CASE 
          WHEN ys.total_bets > 0 THEN (ys.won_bets::float / ys.total_bets * 100)
          ELSE 0 
        END as yesterday_rate
      FROM current_success cs
      CROSS JOIN yesterday_success ys
    `;

    const result = await db.execute(successQuery);
    const data = result.rows[0];

    const currentRate = parseFloat(data.current_rate) || 0;
    const yesterdayRate = parseFloat(data.yesterday_rate) || 0;
    const change = yesterdayRate > 0 ? ((currentRate - yesterdayRate) / yesterdayRate) * 100 : 0;

    res.json({
      value: `${currentRate.toFixed(1)}%`,
      change,
      trend: change > 0 ? 'up' : change < 0 ? 'down' : 'neutral'
    });
  } catch (error) {
    console.error('Quick success rate error:', error);
    res.status(500).json({ error: 'Failed to fetch success rate data' });
  }
});

export default router;
