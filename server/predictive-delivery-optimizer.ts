import { z } from 'zod';

// Enhanced matcher parameters schema
export const matcherParamsSchema = z.object({
  bankroll: z.number().positive(),
  commission: z.number().min(0).max(1).default(0.01), // 1% default
  slippage: z.number().min(0).max(1).default(0.005), // 0.5% default
  riskLevel: z.enum(['conservative', 'balanced', 'aggressive']).default('balanced'),
  maxStakePercentage: z.number().min(0.01).max(1).default(0.1), // 10% max stake
  minOdds: z.number().positive().default(1.1),
  maxOdds: z.number().positive().default(10),
});

export type MatcherParams = z.infer<typeof matcherParamsSchema>;

export interface BookmakerOdds {
  bookmaker: string;
  odds: number;
  maxStake?: number;
  commission?: number;
}

export interface MatcherResult {
  totalStake: number;
  expectedProfit: number;
  roi: number;
  stakes: Array<{
    bookmaker: string;
    stake: number;
    odds: number;
    potentialReturn: number;
    commission: number;
    netReturn: number;
  }>;
  riskAssessment: {
    level: string;
    factors: string[];
    confidence: number;
  };
}

export class PredictiveDeliveryOptimizer {
  private static getRiskMultiplier(riskLevel: string): number {
    switch (riskLevel) {
      case 'conservative': return 0.8;
      case 'balanced': return 1.0;
      case 'aggressive': return 1.2;
      default: return 1.0;
    }
  }

  private static calculateArbitrageStakes(
    odds: BookmakerOdds[],
    params: MatcherParams
  ): MatcherResult | null {
    // Check if arbitrage opportunity exists
    const impliedProbabilities = odds.map(o => 1 / o.odds);
    const totalProbability = impliedProbabilities.reduce((sum, prob) => sum + prob, 0);
    
    if (totalProbability >= 1) {
      return null; // No arbitrage opportunity
    }
    
    const riskMultiplier = this.getRiskMultiplier(params.riskLevel);
    const effectiveBankroll = params.bankroll * params.maxStakePercentage * riskMultiplier;
    
    const stakes = odds.map((bookmaker, index) => {
      const baseStake = effectiveBankroll / (totalProbability * bookmaker.odds);
      
      // Apply slippage
      const slippageAdjustment = 1 - params.slippage;
      const adjustedStake = baseStake * slippageAdjustment;
      
      // Apply commission
      const commission = (bookmaker.commission || params.commission) * adjustedStake;
      const netStake = adjustedStake - commission;
      
      // Check max stake limits
      const finalStake = bookmaker.maxStake 
        ? Math.min(netStake, bookmaker.maxStake)
        : netStake;
      
      const potentialReturn = finalStake * bookmaker.odds;
      const netReturn = potentialReturn - commission;
      
      return {
        bookmaker: bookmaker.bookmaker,
        stake: finalStake,
        odds: bookmaker.odds,
        potentialReturn,
        commission,
        netReturn,
      };
    });
    
    const totalStake = stakes.reduce((sum, stake) => sum + stake.stake, 0);
    const minReturn = Math.min(...stakes.map(s => s.netReturn));
    const expectedProfit = minReturn - totalStake;
    const roi = (expectedProfit / totalStake) * 100;
    
    // Risk assessment
    const riskFactors = [];
    if (totalStake > params.bankroll * 0.2) riskFactors.push('High stake percentage');
    if (roi < 1) riskFactors.push('Low ROI');
    if (odds.some(o => o.odds > params.maxOdds)) riskFactors.push('High odds detected');
    if (odds.some(o => o.odds < params.minOdds)) riskFactors.push('Low odds detected');
    
    const confidence = Math.max(0, Math.min(100, 
      100 - (riskFactors.length * 20) - (totalProbability * 50)
    ));
    
    return {
      totalStake,
      expectedProfit,
      roi,
      stakes,
      riskAssessment: {
        level: riskFactors.length === 0 ? 'Low' : riskFactors.length <= 2 ? 'Medium' : 'High',
        factors: riskFactors,
        confidence,
      },
    };
  }

  static async calculateOptimalStakes(
    opportunities: BookmakerOdds[],
    params: MatcherParams
  ): Promise<MatcherResult | null> {
    try {
      // Validate parameters
      const validatedParams = matcherParamsSchema.parse(params);
      
      // Filter odds based on min/max criteria
      const filteredOdds = opportunities.filter(
        o => o.odds >= validatedParams.minOdds && o.odds <= validatedParams.maxOdds
      );
      
      if (filteredOdds.length < 2) {
        throw new Error('Not enough valid odds for arbitrage calculation');
      }
      
      return this.calculateArbitrageStakes(filteredOdds, validatedParams);
    } catch (error) {
      console.error('Error calculating optimal stakes:', error);
      throw error;
    }
  }

  // Dutch betting calculator for multiple outcomes
  static async calculateDutchBetting(
    selections: Array<{ selection: string; odds: number; confidence?: number }>,
    params: MatcherParams
  ): Promise<MatcherResult> {
    const totalProbability = selections.reduce((sum, sel) => sum + (1 / sel.odds), 0);
    const riskMultiplier = this.getRiskMultiplier(params.riskLevel);
    const effectiveBankroll = params.bankroll * params.maxStakePercentage * riskMultiplier;
    
    const stakes = selections.map(selection => {
      const probability = 1 / selection.odds;
      const baseStake = (effectiveBankroll * probability) / totalProbability;
      
      // Apply confidence weighting if provided
      const confidenceWeight = selection.confidence ? selection.confidence / 100 : 1;
      const weightedStake = baseStake * confidenceWeight;
      
      // Apply slippage and commission
      const slippageAdjustment = 1 - params.slippage;
      const adjustedStake = weightedStake * slippageAdjustment;
      const commission = params.commission * adjustedStake;
      const finalStake = adjustedStake - commission;
      
      const potentialReturn = finalStake * selection.odds;
      const netReturn = potentialReturn - commission;
      
      return {
        bookmaker: selection.selection,
        stake: finalStake,
        odds: selection.odds,
        potentialReturn,
        commission,
        netReturn,
      };
    });
    
    const totalStake = stakes.reduce((sum, stake) => sum + stake.stake, 0);
    const avgReturn = stakes.reduce((sum, stake) => sum + stake.netReturn, 0) / stakes.length;
    const expectedProfit = avgReturn - totalStake;
    const roi = (expectedProfit / totalStake) * 100;
    
    return {
      totalStake,
      expectedProfit,
      roi,
      stakes,
      riskAssessment: {
        level: roi > 5 ? 'Low' : roi > 2 ? 'Medium' : 'High',
        factors: roi < 1 ? ['Low expected return'] : [],
        confidence: Math.min(100, Math.max(0, roi * 10)),
      },
    };
  }
}