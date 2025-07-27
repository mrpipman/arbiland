/**
 * Strategic Enhancement API Routes
 * Real-time strategic metrics and enhancement roadmaps
 */

import { Router } from 'express';
import { strategicEngine } from '../strategic-enhancement.js';
import { isAuthenticated } from '../replitAuth.js';

const router = Router();

// Get current strategic metrics
router.get('/metrics', isAuthenticated, async (req, res) => {
  try {
    const metrics = await strategicEngine.generateStrategicMetrics();
    res.json(metrics);
  } catch (error) {
    console.error('Error fetching strategic metrics:', error);
    res.status(500).json({ message: 'Failed to fetch strategic metrics' });
  }
});

// Get prioritized enhancement strategies
router.get('/strategies', isAuthenticated, async (req, res) => {
  try {
    const strategies = await strategicEngine.prioritizeStrategies();
    res.json(strategies);
  } catch (error) {
    console.error('Error fetching strategies:', error);
    res.status(500).json({ message: 'Failed to fetch strategies' });
  }
});

// Get comprehensive strategic report
router.get('/report', isAuthenticated, async (req, res) => {
  try {
    const report = await strategicEngine.generateStrategicReport();
    res.json(report);
  } catch (error) {
    console.error('Error generating strategic report:', error);
    res.status(500).json({ message: 'Failed to generate strategic report' });
  }
});

// Strategic dashboard data for executives
router.get('/dashboard', isAuthenticated, async (req, res) => {
  try {
    const [metrics, strategies, report] = await Promise.all([
      strategicEngine.generateStrategicMetrics(),
      strategicEngine.prioritizeStrategies(),
      strategicEngine.generateStrategicReport()
    ]);

    const dashboardData = {
      overview: {
        market_position: report.competitive_analysis.market_position,
        performance_score: metrics.platformOptimization.systemPerformance,
        user_satisfaction: metrics.userBehaviorAnalytics.engagementScore,
        market_opportunity: metrics.marketIntelligence.inefficiencyScore
      },
      kpis: {
        prediction_accuracy: metrics.platformOptimization.predictionAccuracy,
        execution_speed: metrics.platformOptimization.executionSpeed,
        system_uptime: metrics.platformOptimization.uptime,
        market_share: metrics.marketIntelligence.competitorAnalysis.marketShare
      },
      top_initiatives: strategies.slice(0, 3).map(strategy => ({
        name: strategy.name,
        category: strategy.category,
        impact: strategy.impact,
        roi: strategy.roi,
        timeline: strategy.timeline,
        status: 'planning' // Would be dynamic in real implementation
      })),
      risk_assessment: {
        technical_risk: 'Low',
        market_risk: 'Medium',
        competitive_risk: 'Low',
        operational_risk: 'Very Low'
      },
      resource_allocation: {
        technology: 45,
        marketing: 25,
        operations: 20,
        research: 10
      }
    };

    res.json(dashboardData);
  } catch (error) {
    console.error('Error generating strategic dashboard:', error);
    res.status(500).json({ message: 'Failed to generate strategic dashboard' });
  }
});

export { router as strategicRouter };