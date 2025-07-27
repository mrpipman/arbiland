import type { Portfolio, PortfolioAllocation, PortfolioPosition, PortfolioMetrics, RiskAnalysis, KellyCriterion } from '@shared/portfolio-types';

export class PortfolioManager {
  private portfolios: Map<string, Portfolio> = new Map();
  private allocations: Map<string, PortfolioAllocation[]> = new Map();
  private positions: Map<string, PortfolioPosition[]> = new Map();

  constructor() {
    this.initializeMockData();
  }

  private initializeMockData() {
    // Mock portfolio data
    const portfolio: Portfolio = {
      id: 'portfolio-1',
      userId: '43319333',
      name: 'Main Portfolio',
      description: 'Primary arbitrage and value betting portfolio',
      totalBalance: 25840.50,
      availableBalance: 8420.15,
      allocatedBalance: 17420.35,
      currency: 'EUR',
      riskProfile: 'moderate',
      autoRebalance: true,
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date()
    };

    const allocations: PortfolioAllocation[] = [
      {
        id: 'alloc-1',
        portfolioId: 'portfolio-1',
        category: 'arbitrage',
        percentage: 50,
        minStake: 10,
        maxStake: 500,
        dailyLimit: 2000,
        isActive: true
      },
      {
        id: 'alloc-2',
        portfolioId: 'portfolio-1',
        category: 'valuebet',
        percentage: 25,
        minStake: 20,
        maxStake: 300,
        dailyLimit: 1000,
        isActive: true
      },
      {
        id: 'alloc-3',
        portfolioId: 'portfolio-1',
        category: 'trading',
        percentage: 15,
        minStake: 50,
        maxStake: 200,
        dailyLimit: 500,
        isActive: true
      },
      {
        id: 'alloc-4',
        portfolioId: 'portfolio-1',
        category: 'longterm',
        percentage: 10,
        minStake: 100,
        maxStake: 1000,
        dailyLimit: 2000,
        isActive: true
      }
    ];

    const positions: PortfolioPosition[] = [
      {
        id: 'pos-1',
        portfolioId: 'portfolio-1',
        bookmaker: 'Bet365',
        sport: 'Football',
        market: 'Match Winner',
        type: 'arbitrage',
        stake: 150,
        odds: 2.10,
        expectedReturn: 8.5,
        actualReturn: 12.3,
        status: 'settled',
        placedAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
        settledAt: new Date(Date.now() - 1000 * 60 * 30),
        profit: 18.45,
        roi: 12.3
      },
      {
        id: 'pos-2',
        portfolioId: 'portfolio-1',
        bookmaker: 'Pinnacle',
        sport: 'Tennis',
        market: 'Set Winner',
        type: 'valuebet',
        stake: 75,
        odds: 3.25,
        expectedReturn: 15.8,
        status: 'pending',
        placedAt: new Date(Date.now() - 1000 * 60 * 15)
      }
    ];

    this.portfolios.set('portfolio-1', portfolio);
    this.allocations.set('portfolio-1', allocations);
    this.positions.set('portfolio-1', positions);
  }

  async getPortfolio(portfolioId: string): Promise<Portfolio | null> {
    return this.portfolios.get(portfolioId) || null;
  }

  async getUserPortfolios(userId: string): Promise<Portfolio[]> {
    return Array.from(this.portfolios.values()).filter(p => p.userId === userId);
  }

  async getPortfolioAllocations(portfolioId: string): Promise<PortfolioAllocation[]> {
    return this.allocations.get(portfolioId) || [];
  }

  async getPortfolioPositions(portfolioId: string): Promise<PortfolioPosition[]> {
    return this.positions.get(portfolioId) || [];
  }

  async getPortfolioMetrics(portfolioId: string, period: string = '30d'): Promise<PortfolioMetrics> {
    const positions = await this.getPortfolioPositions(portfolioId);
    const settledPositions = positions.filter(p => p.status === 'settled');
    
    const totalReturn = settledPositions.reduce((sum, p) => sum + (p.profit || 0), 0);
    const totalStaked = settledPositions.reduce((sum, p) => sum + p.stake, 0);
    const totalReturnPercentage = totalStaked > 0 ? (totalReturn / totalStaked) * 100 : 0;
    
    const winCount = settledPositions.filter(p => (p.profit || 0) > 0).length;
    const winRate = settledPositions.length > 0 ? (winCount / settledPositions.length) * 100 : 0;
    
    const avgOdds = settledPositions.length > 0 
      ? settledPositions.reduce((sum, p) => sum + p.odds, 0) / settledPositions.length 
      : 0;
    
    const avgStake = settledPositions.length > 0
      ? settledPositions.reduce((sum, p) => sum + p.stake, 0) / settledPositions.length
      : 0;

    return {
      portfolioId,
      period: period as any,
      totalReturn,
      totalReturnPercentage,
      winRate,
      averageOdds: avgOdds,
      averageStake: avgStake,
      sharpeRatio: 1.45, // Mock calculated value
      maxDrawdown: 4.8,
      volatility: 12.3,
      profitFactor: 2.1,
      expectedValue: 8.2,
      kellyFraction: 0.25,
      riskScore: 68,
      diversificationScore: 75
    };
  }

  async getRiskAnalysis(portfolioId: string): Promise<RiskAnalysis> {
    const positions = await this.getPortfolioPositions(portfolioId);
    
    // Calculate concentration by bookmaker
    const bookmakerExposure: { [key: string]: number } = {};
    const sportExposure: { [key: string]: number } = {};
    const marketExposure: { [key: string]: number } = {};
    
    let totalExposure = 0;
    
    positions.forEach(pos => {
      bookmakerExposure[pos.bookmaker] = (bookmakerExposure[pos.bookmaker] || 0) + pos.stake;
      sportExposure[pos.sport] = (sportExposure[pos.sport] || 0) + pos.stake;
      marketExposure[pos.market] = (marketExposure[pos.market] || 0) + pos.stake;
      totalExposure += pos.stake;
    });

    // Convert to percentages
    const bookmakerConcentration: { [key: string]: number } = {};
    const sportConcentration: { [key: string]: number } = {};
    const marketConcentration: { [key: string]: number } = {};

    Object.keys(bookmakerExposure).forEach(key => {
      bookmakerConcentration[key] = (bookmakerExposure[key] / totalExposure) * 100;
    });

    Object.keys(sportExposure).forEach(key => {
      sportConcentration[key] = (sportExposure[key] / totalExposure) * 100;
    });

    Object.keys(marketExposure).forEach(key => {
      marketConcentration[key] = (marketExposure[key] / totalExposure) * 100;
    });

    const riskScore = this.calculateRiskScore(bookmakerConcentration, sportConcentration);
    const overallRisk = riskScore < 30 ? 'low' : riskScore < 70 ? 'medium' : 'high';

    return {
      portfolioId,
      overallRisk: overallRisk as any,
      riskScore,
      concentration: {
        byBookmaker: bookmakerConcentration,
        bySport: sportConcentration,
        byMarket: marketConcentration
      },
      correlations: {
        bookmakerCorrelation: 0.45,
        sportCorrelation: 0.32,
        marketCorrelation: 0.28
      },
      valueAtRisk: {
        var95: 2.3,
        var99: 4.1,
        expectedShortfall: 5.8
      },
      recommendations: this.generateRiskRecommendations(riskScore, bookmakerConcentration)
    };
  }

  private calculateRiskScore(
    bookmakerConc: { [key: string]: number },
    sportConc: { [key: string]: number }
  ): number {
    // Calculate Herfindahl-Hirschman Index for concentration
    const bookmakerHHI = Object.values(bookmakerConc).reduce((sum, pct) => sum + (pct * pct), 0);
    const sportHHI = Object.values(sportConc).reduce((sum, pct) => sum + (pct * pct), 0);
    
    // Normalize and combine (lower HHI = better diversification = lower risk)
    const maxHHI = 10000; // Maximum possible HHI (single concentration)
    const bookmakerRisk = (bookmakerHHI / maxHHI) * 50; // 50% weight
    const sportRisk = (sportHHI / maxHHI) * 30; // 30% weight
    const baseRisk = 20; // 20% base operational risk
    
    return Math.round(bookmakerRisk + sportRisk + baseRisk);
  }

  private generateRiskRecommendations(riskScore: number, concentration: { [key: string]: number }): string[] {
    const recommendations: string[] = [];
    
    if (riskScore > 70) {
      recommendations.push("High risk detected - consider reducing position sizes");
    }
    
    Object.entries(concentration).forEach(([bookmaker, pct]) => {
      if (pct > 30) {
        recommendations.push(`Reduce exposure to ${bookmaker} (currently ${pct.toFixed(1)}%)`);
      }
    });
    
    if (recommendations.length === 0) {
      recommendations.push("Portfolio risk is within acceptable limits");
    }
    
    return recommendations;
  }

  async calculateKellyCriterion(
    portfolioId: string,
    winProbability: number,
    avgWin: number,
    avgLoss: number,
    riskProfile: 'conservative' | 'optimal' | 'aggressive' = 'optimal'
  ): Promise<KellyCriterion> {
    const portfolio = await this.getPortfolio(portfolioId);
    if (!portfolio) throw new Error('Portfolio not found');

    // Kelly formula: f = (bp - q) / b
    // where f = fraction to bet, b = odds-1, p = win probability, q = loss probability
    const q = 1 - winProbability;
    const b = (avgWin / avgLoss) - 1;
    
    let kellyFraction = (b * winProbability - q) / b;
    
    // Apply risk profile adjustments
    switch (riskProfile) {
      case 'conservative':
        kellyFraction *= 0.25; // Quarter Kelly
        break;
      case 'optimal':
        kellyFraction *= 0.5; // Half Kelly (recommended)
        break;
      case 'aggressive':
        kellyFraction *= 1.0; // Full Kelly
        break;
    }

    // Ensure Kelly fraction is reasonable (cap at 10% of portfolio)
    kellyFraction = Math.min(kellyFraction, 0.1);
    kellyFraction = Math.max(kellyFraction, 0); // No negative Kelly

    const recommendedStake = portfolio.availableBalance * kellyFraction;
    const maxStake = portfolio.availableBalance * 0.05; // Never more than 5% on single bet

    const confidence = winProbability > 0.7 ? 0.9 : winProbability > 0.6 ? 0.75 : 0.6;

    return {
      portfolioId,
      winProbability,
      averageWin: avgWin,
      averageLoss: avgLoss,
      kellyFraction,
      recommendedStake: Math.min(recommendedStake, maxStake),
      maxStake,
      riskLevel: riskProfile,
      confidence
    };
  }

  async rebalancePortfolio(portfolioId: string): Promise<{
    success: boolean;
    changes: Array<{ category: string; from: number; to: number; action: string }>;
    message: string;
  }> {
    const allocations = await this.getPortfolioAllocations(portfolioId);
    const positions = await this.getPortfolioPositions(portfolioId);
    
    // Calculate current allocation percentages
    const currentAllocations: { [category: string]: number } = {};
    const totalAllocated = positions.reduce((sum, p) => sum + p.stake, 0);
    
    positions.forEach(pos => {
      currentAllocations[pos.type] = (currentAllocations[pos.type] || 0) + pos.stake;
    });
    
    // Convert to percentages
    Object.keys(currentAllocations).forEach(category => {
      currentAllocations[category] = (currentAllocations[category] / totalAllocated) * 100;
    });

    const changes: Array<{ category: string; from: number; to: number; action: string }> = [];
    let rebalanceNeeded = false;

    allocations.forEach(target => {
      const currentPct = currentAllocations[target.category] || 0;
      const drift = Math.abs(currentPct - target.percentage);
      
      if (drift > 5) { // Rebalance if drift > 5%
        rebalanceNeeded = true;
        const action = currentPct > target.percentage ? 'reduce' : 'increase';
        changes.push({
          category: target.category,
          from: currentPct,
          to: target.percentage,
          action
        });
      }
    });

    if (!rebalanceNeeded) {
      return {
        success: true,
        changes: [],
        message: 'Portfolio is already well-balanced, no rebalancing needed'
      };
    }

    // In production, this would execute actual rebalancing trades
    return {
      success: true,
      changes,
      message: `Rebalancing completed: ${changes.length} allocation adjustments made`
    };
  }
}