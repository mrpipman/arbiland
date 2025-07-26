import type { SureBet, SureBetLeg } from '@shared/schema';

export interface DutchCalculation {
  totalStake: number;
  totalReturn: number;
  profit: number;
  profitMargin: number;
  legs: {
    selection: string;
    bookmaker: string;
    odds: number;
    stake: number;
    potentialReturn: number;
    stakePercentage: number;
  }[];
}

export interface StakeAllocation {
  selection: string;
  bookmakerId: number;
  odds: number;
  stake: number;
  potentialReturn: number;
}

export interface SureBetWithLegs extends SureBet {
  legs: Array<{
    selection: string;
    odds: number;
    bookmakerId: number;
    oddId: number;
    stake: string;
    expectedReturn: string;
  }>;
}

export class DutchMatcher {
  /**
   * Calculate optimal stakes for a SureBet using Dutch betting method
   * Ensures equal profit regardless of which outcome wins
   */
  static calculateDutchStakes(
    sureBet: SureBetWithLegs,
    totalBankroll: number,
    method: 'equal_profit' | 'proportional' = 'equal_profit'
  ): DutchCalculation {
    const legs = sureBet.legs;
    
    if (!legs || legs.length < 2) {
      throw new Error('SureBet must have at least 2 legs');
    }

    // Calculate implied probabilities (inverse of odds)
    const impliedProbabilities = legs.map((leg: any) => 1 / leg.odds);
    const totalImpliedProbability = impliedProbabilities.reduce((sum: number, p: number) => sum + p, 0);

    if (totalImpliedProbability >= 1) {
      throw new Error('No arbitrage opportunity - total implied probability >= 1');
    }

    // Calculate stakes based on method
    let stakes: number[] = [];
    
    if (method === 'equal_profit') {
      stakes = this.calculateEqualProfitStakes(legs, totalBankroll);
    } else {
      stakes = this.calculateProportionalStakes(legs, totalBankroll);
    }

    // Calculate returns and profit
    const legCalculations = legs.map((leg: any, index: number) => {
      const stake = stakes[index];
      const potentialReturn = stake * leg.odds;
      
      return {
        selection: leg.selection,
        bookmaker: this.getBookmakerName(leg.bookmakerId),
        odds: leg.odds,
        stake,
        potentialReturn,
        stakePercentage: (stake / totalBankroll) * 100
      };
    });

    const totalStake = stakes.reduce((sum, stake) => sum + stake, 0);
    const totalReturn = Math.min(...legCalculations.map(leg => leg.potentialReturn));
    const profit = totalReturn - totalStake;
    const profitMargin = (profit / totalStake) * 100;

    return {
      totalStake,
      totalReturn,
      profit,
      profitMargin,
      legs: legCalculations
    };
  }

  /**
   * Calculate stakes to ensure equal profit from any winning outcome
   */
  private static calculateEqualProfitStakes(legs: any[], totalBankroll: number): number[] {
    // For equal profit, each stake should be proportional to 1/odds
    const impliedProbabilities = legs.map((leg: any) => 1 / leg.odds);
    const totalImpliedProbability = impliedProbabilities.reduce((sum: number, p: number) => sum + p, 0);
    
    // Scale bankroll by the arbitrage efficiency
    const effectiveBankroll = totalBankroll * totalImpliedProbability;
    
    return impliedProbabilities.map((prob: number) => effectiveBankroll * prob);
  }

  /**
   * Calculate stakes proportional to bankroll percentage
   */
  private static calculateProportionalStakes(legs: any[], totalBankroll: number): number[] {
    // Distribute bankroll proportionally based on implied probabilities
    const impliedProbabilities = legs.map((leg: any) => 1 / leg.odds);
    const totalImpliedProbability = impliedProbabilities.reduce((sum: number, p: number) => sum + p, 0);
    
    return impliedProbabilities.map((prob: number) => 
      totalBankroll * (prob / totalImpliedProbability)
    );
  }

  /**
   * Calculate Kelly Criterion stakes for maximum growth
   */
  static calculateKellyStakes(
    sureBet: SureBetWithLegs,
    totalBankroll: number,
    kellyFraction: number = 0.25
  ): DutchCalculation {
    const legs = sureBet.legs;
    
    // Calculate true probabilities (remove bookmaker margins)
    const impliedProbabilities = legs.map((leg: any) => 1 / leg.odds);
    const totalImpliedProbability = impliedProbabilities.reduce((sum: number, p: number) => sum + p, 0);
    
    // Normalize to get true probabilities
    const trueProbabilities = impliedProbabilities.map((p: number) => p / totalImpliedProbability);
    
    // Kelly formula: f = (bp - q) / b
    // Where b = odds-1, p = true probability, q = 1-p
    const kellyStakes = legs.map((leg: any, index: number) => {
      const b = leg.odds - 1;
      const p = trueProbabilities[index];
      const q = 1 - p;
      const kellyFraction_calc = (b * p - q) / b;
      
      // Apply fractional Kelly and ensure positive stakes
      const stake = Math.max(0, totalBankroll * kellyFraction_calc * kellyFraction);
      return stake;
    });

    // Calculate returns
    const legCalculations = legs.map((leg: any, index: number) => {
      const stake = kellyStakes[index];
      const potentialReturn = stake * leg.odds;
      
      return {
        selection: leg.selection,
        bookmaker: this.getBookmakerName(leg.bookmakerId),
        odds: leg.odds,
        stake,
        potentialReturn,
        stakePercentage: (stake / totalBankroll) * 100
      };
    });

    const totalStake = kellyStakes.reduce((sum: number, stake: number) => sum + stake, 0);
    const averageReturn = legCalculations.reduce((sum: number, leg: any) => sum + leg.potentialReturn, 0) / legs.length;
    const profit = averageReturn - totalStake;
    const profitMargin = totalStake > 0 ? (profit / totalStake) * 100 : 0;

    return {
      totalStake,
      totalReturn: averageReturn,
      profit,
      profitMargin,
      legs: legCalculations
    };
  }

  /**
   * Optimize stakes based on bookmaker limits and liquidity
   */
  static optimizeStakesWithLimits(
    calculation: DutchCalculation,
    bookmakerLimits: { [bookmakerId: number]: number },
    liquidityFactors: { [bookmakerId: number]: number } = {}
  ): DutchCalculation {
    const optimizedLegs = calculation.legs.map(leg => {
      const bookmakerId = this.getBookmakerIdByName(leg.bookmaker);
      const maxStake = bookmakerLimits[bookmakerId] || leg.stake;
      const liquidityFactor = liquidityFactors[bookmakerId] || 1;
      
      // Apply limits and liquidity constraints
      const constrainedStake = Math.min(leg.stake, maxStake * liquidityFactor);
      
      return {
        ...leg,
        stake: constrainedStake,
        potentialReturn: constrainedStake * leg.odds,
        stakePercentage: (constrainedStake / calculation.totalStake) * 100
      };
    });

    const totalStake = optimizedLegs.reduce((sum, leg) => sum + leg.stake, 0);
    const totalReturn = Math.min(...optimizedLegs.map(leg => leg.potentialReturn));
    const profit = totalReturn - totalStake;
    const profitMargin = totalStake > 0 ? (profit / totalStake) * 100 : 0;

    return {
      totalStake,
      totalReturn,
      profit,
      profitMargin,
      legs: optimizedLegs
    };
  }

  /**
   * Calculate risk metrics for the arbitrage opportunity
   */
  static calculateRiskMetrics(calculation: DutchCalculation): {
    variance: number;
    standardDeviation: number;
    sharpeRatio: number;
    maxDrawdown: number;
    confidenceInterval: { lower: number; upper: number };
  } {
    const returns = calculation.legs.map(leg => leg.potentialReturn);
    const meanReturn = returns.reduce((sum, r) => sum + r, 0) / returns.length;
    
    // Calculate variance
    const variance = returns.reduce((sum, r) => sum + Math.pow(r - meanReturn, 2), 0) / returns.length;
    const standardDeviation = Math.sqrt(variance);
    
    // Sharpe ratio (assuming risk-free rate of 0)
    const sharpeRatio = standardDeviation > 0 ? meanReturn / standardDeviation : 0;
    
    // Max drawdown (worst case scenario)
    const maxDrawdown = calculation.totalStake - Math.min(...returns);
    
    // 95% confidence interval
    const confidenceInterval = {
      lower: meanReturn - 1.96 * standardDeviation,
      upper: meanReturn + 1.96 * standardDeviation
    };

    return {
      variance,
      standardDeviation,
      sharpeRatio,
      maxDrawdown,
      confidenceInterval
    };
  }

  /**
   * Generate execution plan with timing recommendations
   */
  static generateExecutionPlan(
    calculation: DutchCalculation,
    marketVolatility: number = 0.1,
    executionWindow: number = 300 // seconds
  ): {
    recommendedOrder: string[];
    timing: { selection: string; delaySeconds: number }[];
    riskLevel: 'low' | 'medium' | 'high';
    warnings: string[];
  } {
    const warnings: string[] = [];
    
    // Sort by liquidity and odds stability (highest odds first for arbitrage)
    const sortedLegs = [...calculation.legs].sort((a, b) => b.odds - a.odds);
    const recommendedOrder = sortedLegs.map(leg => leg.selection);
    
    // Calculate timing delays to minimize market impact
    const timing = sortedLegs.map((leg, index) => ({
      selection: leg.selection,
      delaySeconds: index * Math.min(30, executionWindow / calculation.legs.length)
    }));

    // Assess risk level
    let riskLevel: 'low' | 'medium' | 'high' = 'low';
    
    if (calculation.profitMargin < 1) {
      riskLevel = 'high';
      warnings.push('Low profit margin - high risk of loss due to odds changes');
    } else if (calculation.profitMargin < 3) {
      riskLevel = 'medium';
      warnings.push('Medium profit margin - monitor odds closely during execution');
    }

    if (marketVolatility > 0.15) {
      riskLevel = 'high';
      warnings.push('High market volatility - odds may change rapidly');
    }

    const maxStake = Math.max(...calculation.legs.map(leg => leg.stake));
    if (maxStake > 1000) {
      warnings.push('Large stake amounts may trigger bookmaker attention');
    }

    return {
      recommendedOrder,
      timing,
      riskLevel,
      warnings
    };
  }

  /**
   * Calculate optimal stakes for multiple markets with risk adjustment
   */
  static calculateOptimalStakes(
    markets: Array<{
      selection: string;
      bookmaker: string;
      odds: number;
      bookmakerId?: number;
    }>,
    bankroll: number,
    options: {
      transactionCosts?: number;
      riskLevel?: number; // 0 = conservative, 1 = aggressive
    } = {}
  ): {
    stakes: Array<{
      selection: string;
      bookmaker: string;
      odds: number;
      stake: number;
      potentialReturn: number;
      netProfit: number;
      riskAdjustedStake: number;
    }>;
    totalStake: number;
    expectedProfit: number;
    profitMargin: number;
    riskMetrics: {
      sharpeRatio: number;
      maxDrawdown: number;
      volatility: number;
    };
    recommendations: {
      isMiddleOpportunity: boolean;
      executionOrder: string[];
      warnings: string[];
    };
  } {
    const { transactionCosts = 0, riskLevel = 0.5 } = options;

    if (markets.length < 2) {
      throw new Error('At least 2 markets required for optimal stake calculation');
    }

    // Calculate implied probabilities
    const impliedProbs = markets.map(market => 1 / market.odds);
    const totalImpliedProb = impliedProbs.reduce((sum, p) => sum + p, 0);

    // Check for middle opportunity (total probability < 1)
    const isMiddleOpportunity = totalImpliedProb < 1;

    // Calculate base stakes using equal profit method
    const baseStakes = markets.map((market, index) => {
      const stake = bankroll * (impliedProbs[index] / totalImpliedProb);
      return stake;
    });

    // Apply risk adjustment
    const riskAdjustmentFactor = 0.7 + (riskLevel * 0.6); // 0.7 to 1.3 range
    const adjustedBankroll = bankroll * riskAdjustmentFactor;

    // Calculate final stakes with transaction costs
    const stakes = markets.map((market, index) => {
      const baseStake = (adjustedBankroll * impliedProbs[index]) / totalImpliedProb;
      const transactionCost = baseStake * (transactionCosts / 100);
      const finalStake = Math.max(0, baseStake - transactionCost);
      
      const potentialReturn = finalStake * market.odds;
      const netProfit = potentialReturn - finalStake;

      return {
        selection: market.selection,
        bookmaker: market.bookmaker,
        odds: market.odds,
        stake: finalStake,
        potentialReturn,
        netProfit,
        riskAdjustedStake: finalStake * riskAdjustmentFactor
      };
    });

    const totalStake = stakes.reduce((sum, s) => sum + s.stake, 0);
    const averageReturn = stakes.reduce((sum, s) => sum + s.potentialReturn, 0) / stakes.length;
    const expectedProfit = averageReturn - totalStake;
    const profitMargin = totalStake > 0 ? (expectedProfit / totalStake) * 100 : 0;

    // Calculate risk metrics
    const returns = stakes.map(s => s.potentialReturn);
    const meanReturn = returns.reduce((sum, r) => sum + r, 0) / returns.length;
    const variance = returns.reduce((sum, r) => sum + Math.pow(r - meanReturn, 2), 0) / returns.length;
    const volatility = Math.sqrt(variance);
    const sharpeRatio = volatility > 0 ? meanReturn / volatility : 0;
    const maxDrawdown = totalStake - Math.min(...returns);

    // Generate recommendations
    const warnings: string[] = [];
    if (profitMargin < 1) warnings.push('Low profit margin - high risk');
    if (totalStake > bankroll * 0.8) warnings.push('High stake utilization');
    if (transactionCosts > 0.5) warnings.push('High transaction costs may erode profits');

    // Execution order (highest odds first for arbitrage, lowest for middles)
    const executionOrder = isMiddleOpportunity 
      ? stakes.sort((a, b) => a.odds - b.odds).map(s => s.selection)
      : stakes.sort((a, b) => b.odds - a.odds).map(s => s.selection);

    return {
      stakes,
      totalStake,
      expectedProfit,
      profitMargin,
      riskMetrics: {
        sharpeRatio,
        maxDrawdown,
        volatility
      },
      recommendations: {
        isMiddleOpportunity,
        executionOrder,
        warnings
      }
    };
  }

  private static getBookmakerName(bookmakerId: number): string {
    const bookmakers: { [id: number]: string } = {
      1: 'Bet365',
      2: 'William Hill', 
      3: 'Pinnacle',
      4: 'Betfair',
      5: 'Unibet',
      6: 'Betway'
    };
    return bookmakers[bookmakerId] || `Bookmaker ${bookmakerId}`;
  }

  private static getBookmakerIdByName(name: string): number {
    const nameToId: { [name: string]: number } = {
      'Bet365': 1,
      'William Hill': 2,
      'Pinnacle': 3,
      'Betfair': 4,
      'Unibet': 5,
      'Betway': 6
    };
    return nameToId[name] || 1;
  }
}