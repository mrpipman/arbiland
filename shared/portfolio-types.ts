export interface Portfolio {
  id: string;
  userId: string;
  name: string;
  description: string;
  totalBalance: number;
  availableBalance: number;
  allocatedBalance: number;
  currency: string;
  riskProfile: 'conservative' | 'moderate' | 'aggressive';
  autoRebalance: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface PortfolioAllocation {
  id: string;
  portfolioId: string;
  category: 'arbitrage' | 'valuebet' | 'trading' | 'longterm';
  percentage: number;
  minStake: number;
  maxStake: number;
  dailyLimit: number;
  isActive: boolean;
}

export interface PortfolioPosition {
  id: string;
  portfolioId: string;
  bookmaker: string;
  sport: string;
  market: string;
  type: 'arbitrage' | 'valuebet' | 'trading' | 'longterm';
  stake: number;
  odds: number;
  expectedReturn?: number;
  actualReturn?: number;
  status: 'pending' | 'settled' | 'cancelled';
  placedAt: Date;
  settledAt?: Date;
  profit?: number;
  roi?: number;
}

export interface PortfolioMetrics {
  portfolioId: string;
  period: '7d' | '30d' | '90d' | '1y';
  totalReturn: number;
  totalReturnPercentage: number;
  winRate: number;
  averageOdds: number;
  averageStake: number;
  sharpeRatio: number;
  maxDrawdown: number;
  volatility: number;
  profitFactor: number;
  expectedValue: number;
  kellyFraction: number;
  riskScore: number;
  diversificationScore: number;
}

export interface RiskAnalysis {
  portfolioId: string;
  overallRisk: 'low' | 'medium' | 'high';
  riskScore: number;
  concentration: {
    byBookmaker: { [key: string]: number };
    bySport: { [key: string]: number };
    byMarket: { [key: string]: number };
  };
  correlations: {
    bookmakerCorrelation: number;
    sportCorrelation: number;
    marketCorrelation: number;
  };
  valueAtRisk: {
    var95: number;
    var99: number;
    expectedShortfall: number;
  };
  recommendations: string[];
}

export interface KellyCriterion {
  portfolioId: string;
  winProbability: number;
  averageWin: number;
  averageLoss: number;
  kellyFraction: number;
  recommendedStake: number;
  maxStake: number;
  riskLevel: 'conservative' | 'optimal' | 'aggressive';
  confidence: number;
}