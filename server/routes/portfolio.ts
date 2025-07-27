import express from 'express';
import { isAuthenticated } from '../replitAuth.js';
import { PortfolioManager } from '../services/portfolioManager.js';

const router = express.Router();
const portfolioManager = new PortfolioManager();

// Get user portfolios
router.get('/', isAuthenticated, async (req, res) => {
  try {
    const userId = (req as any).user.claims.sub;
    const portfolios = await portfolioManager.getUserPortfolios(userId);
    res.json(portfolios);
  } catch (error) {
    console.error('Error fetching portfolios:', error);
    res.status(500).json({ message: 'Failed to fetch portfolios' });
  }
});

// Get specific portfolio
router.get('/:id', isAuthenticated, async (req, res) => {
  try {
    const { id } = req.params;
    const portfolio = await portfolioManager.getPortfolio(id);
    
    if (!portfolio) {
      return res.status(404).json({ message: 'Portfolio not found' });
    }
    
    res.json(portfolio);
  } catch (error) {
    console.error('Error fetching portfolio:', error);
    res.status(500).json({ message: 'Failed to fetch portfolio' });
  }
});

// Get portfolio allocations
router.get('/:id/allocations', isAuthenticated, async (req, res) => {
  try {
    const { id } = req.params;
    const allocations = await portfolioManager.getPortfolioAllocations(id);
    res.json(allocations);
  } catch (error) {
    console.error('Error fetching allocations:', error);
    res.status(500).json({ message: 'Failed to fetch allocations' });
  }
});

// Get portfolio positions
router.get('/:id/positions', isAuthenticated, async (req, res) => {
  try {
    const { id } = req.params;
    const { status, limit = 50 } = req.query;
    
    let positions = await portfolioManager.getPortfolioPositions(id);
    
    if (status) {
      positions = positions.filter(p => p.status === status);
    }
    
    positions = positions.slice(0, parseInt(limit as string));
    
    res.json(positions);
  } catch (error) {
    console.error('Error fetching positions:', error);
    res.status(500).json({ message: 'Failed to fetch positions' });
  }
});

// Get portfolio metrics
router.get('/:id/metrics', isAuthenticated, async (req, res) => {
  try {
    const { id } = req.params;
    const { period = '30d' } = req.query;
    
    const metrics = await portfolioManager.getPortfolioMetrics(id, period as string);
    res.json(metrics);
  } catch (error) {
    console.error('Error fetching metrics:', error);
    res.status(500).json({ message: 'Failed to fetch metrics' });
  }
});

// Get risk analysis
router.get('/:id/risk', isAuthenticated, async (req, res) => {
  try {
    const { id } = req.params;
    const riskAnalysis = await portfolioManager.getRiskAnalysis(id);
    res.json(riskAnalysis);
  } catch (error) {
    console.error('Error fetching risk analysis:', error);
    res.status(500).json({ message: 'Failed to fetch risk analysis' });
  }
});

// Calculate Kelly Criterion
router.post('/:id/kelly', isAuthenticated, async (req, res) => {
  try {
    const { id } = req.params;
    const { winProbability, avgWin, avgLoss, riskProfile = 'optimal' } = req.body;
    
    if (!winProbability || !avgWin || !avgLoss) {
      return res.status(400).json({ 
        message: 'Missing required parameters: winProbability, avgWin, avgLoss' 
      });
    }
    
    const kelly = await portfolioManager.calculateKellyCriterion(
      id,
      winProbability,
      avgWin,
      avgLoss,
      riskProfile
    );
    
    res.json(kelly);
  } catch (error) {
    console.error('Error calculating Kelly Criterion:', error);
    res.status(500).json({ message: 'Failed to calculate Kelly Criterion' });
  }
});

// Rebalance portfolio
router.post('/:id/rebalance', isAuthenticated, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await portfolioManager.rebalancePortfolio(id);
    res.json(result);
  } catch (error) {
    console.error('Error rebalancing portfolio:', error);
    res.status(500).json({ message: 'Failed to rebalance portfolio' });
  }
});

// Get portfolio dashboard data (combined endpoint for efficiency)
router.get('/:id/dashboard', isAuthenticated, async (req, res) => {
  try {
    const { id } = req.params;
    
    const [portfolio, allocations, positions, metrics, riskAnalysis] = await Promise.all([
      portfolioManager.getPortfolio(id),
      portfolioManager.getPortfolioAllocations(id),
      portfolioManager.getPortfolioPositions(id),
      portfolioManager.getPortfolioMetrics(id),
      portfolioManager.getRiskAnalysis(id)
    ]);
    
    if (!portfolio) {
      return res.status(404).json({ message: 'Portfolio not found' });
    }
    
    // Calculate current vs target allocations
    const currentAllocations: { [category: string]: number } = {};
    const totalAllocated = positions.reduce((sum, p) => sum + p.stake, 0);
    
    positions.forEach(pos => {
      currentAllocations[pos.type] = (currentAllocations[pos.type] || 0) + pos.stake;
    });
    
    // Convert to percentages and create allocation comparison
    const allocationData = allocations.map(target => {
      const currentAmount = currentAllocations[target.category] || 0;
      const currentPct = totalAllocated > 0 ? (currentAmount / totalAllocated) * 100 : 0;
      
      // Mock performance data (in production, calculate from actual returns)
      const performance = {
        'arbitrage': 8.2,
        'valuebet': 12.1,
        'trading': -2.3,
        'longterm': 6.8
      }[target.category] || 0;
      
      return {
        category: target.category,
        allocated: Math.round(currentPct * 10) / 10,
        target: target.percentage,
        performance,
        color: {
          'arbitrage': '#00d4aa',
          'valuebet': '#3b82f6',
          'trading': '#f59e0b',
          'longterm': '#8b5cf6'
        }[target.category] || '#6b7280'
      };
    });
    
    // Active positions count
    const activePositions = positions.filter(p => p.status === 'pending').length;
    
    // Today's P&L (mock calculation)
    const todayPnL = 1240.85;
    const todayPnLPercentage = (todayPnL / portfolio.totalBalance) * 100;
    
    const dashboardData = {
      portfolio: {
        ...portfolio,
        todayPnL,
        todayPnLPercentage,
        activePositions
      },
      allocations: allocationData,
      metrics,
      riskAnalysis,
      recentPositions: positions.slice(0, 10),
      summary: {
        totalPositions: positions.length,
        settledPositions: positions.filter(p => p.status === 'settled').length,
        pendingPositions: positions.filter(p => p.status === 'pending').length,
        totalProfit: positions
          .filter(p => p.status === 'settled')
          .reduce((sum, p) => sum + (p.profit || 0), 0)
      }
    };
    
    res.json(dashboardData);
  } catch (error) {
    console.error('Error fetching portfolio dashboard:', error);
    res.status(500).json({ message: 'Failed to fetch portfolio dashboard' });
  }
});

export default router;