/**
 * Middle Betting Calculator
 * 
 * Middle betting is a strategy where you place both back and lay bets
 * on the same selection at different bookmakers to create a profitable
 * scenario regardless of the outcome, with extra profit if the result
 * falls within a specific "middle" range.
 */

export interface MiddleBetInput {
  backOdds: number; // Decimal odds for backing
  layOdds: number; // Decimal odds for laying
  backStake: number; // Stake amount for back bet
  commission?: number; // Lay bet commission (default: 5%)
}

export interface MiddleBetResult {
  backStake: number;
  layStake: number;
  layLiability: number; // Amount at risk on lay bet
  profitIfBack: number; // Profit if back bet wins
  profitIfLay: number; // Profit if lay bet wins (back loses)
  profitIfMiddle: number; // Additional profit if result falls in middle
  middleRange: {
    lower: number;
    upper: number;
    probability: number;
  };
  breakEvenPoint: number;
  totalStakeRequired: number;
  roi: number; // Return on investment percentage
  isProfit: boolean;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  warnings: string[];
}

export interface HandicapMiddleInput {
  eventType: 'handicap' | 'total_goals' | 'total_points';
  backLine: number; // Back bet line (e.g., -1.5 handicap)
  layLine: number; // Lay bet line (e.g., -0.5 handicap)
  backOdds: number;
  layOdds: number;
  backStake: number;
  commission?: number;
}

export interface HandicapMiddleResult extends MiddleBetResult {
  middleScenarios: Array<{
    description: string;
    probability: number;
    profit: number;
  }>;
  optimalMiddleOutcome: string;
}

/**
 * Calculate middle betting opportunity
 */
export function calculateMiddleBet(input: MiddleBetInput): MiddleBetResult {
  const { backOdds, layOdds, backStake, commission = 0.05 } = input;
  
  // Validate inputs
  if (backOdds <= 1 || layOdds <= 1) {
    throw new Error('Odds must be greater than 1.0');
  }
  if (backStake <= 0) {
    throw new Error('Back stake must be positive');
  }
  if (layOdds <= backOdds) {
    throw new Error('Lay odds must be higher than back odds for middle opportunity');
  }

  // Calculate lay stake to balance the bet
  // For middle betting, we typically want to minimize loss on non-middle outcomes
  const layStake = (backStake * backOdds) / layOdds;
  const layLiability = layStake * (layOdds - 1);
  
  // Calculate profits for each scenario
  const backWinProfit = (backStake * backOdds) - backStake - layLiability;
  const layWinProfit = layStake * (1 - commission) - backStake;
  
  // Middle range calculation (simplified for decimal odds)
  const impliedProbBack = 1 / backOdds;
  const impliedProbLay = 1 / layOdds;
  const middleProbability = Math.abs(impliedProbLay - impliedProbBack);
  
  // Middle profit (when both bets can win in certain scenarios)
  const middleProfit = Math.max(backWinProfit, layWinProfit) + Math.min(backWinProfit, layWinProfit);
  
  const totalStakeRequired = backStake + layLiability;
  const averageProfit = (backWinProfit + layWinProfit) / 2;
  const roi = (averageProfit / totalStakeRequired) * 100;
  
  // Break-even calculation
  const breakEvenPoint = totalStakeRequired / Math.max(backWinProfit, layWinProfit);
  
  // Risk assessment
  let riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  const lossRisk = Math.abs(Math.min(backWinProfit, layWinProfit)) / totalStakeRequired;
  if (lossRisk <= 0.02) riskLevel = 'LOW';
  else if (lossRisk <= 0.05) riskLevel = 'MEDIUM';
  else riskLevel = 'HIGH';
  
  // Generate warnings
  const warnings: string[] = [];
  if (backWinProfit < 0 && layWinProfit < 0) {
    warnings.push('Both outcomes result in losses - not a profitable middle bet');
  }
  if (middleProbability < 0.05) {
    warnings.push('Very narrow middle range - limited profit opportunities');
  }
  if (commission > 0.06) {
    warnings.push('High commission rate reduces profitability');
  }
  if (totalStakeRequired > backStake * 10) {
    warnings.push('High liability required - ensure sufficient bankroll');
  }

  return {
    backStake,
    layStake,
    layLiability,
    profitIfBack: backWinProfit,
    profitIfLay: layWinProfit,
    profitIfMiddle: middleProfit,
    middleRange: {
      lower: backOdds,
      upper: layOdds,
      probability: middleProbability
    },
    breakEvenPoint,
    totalStakeRequired,
    roi,
    isProfit: backWinProfit > 0 || layWinProfit > 0,
    riskLevel,
    warnings
  };
}

/**
 * Calculate handicap or totals middle betting opportunity
 */
export function calculateHandicapMiddle(input: HandicapMiddleInput): HandicapMiddleResult {
  const basicResult = calculateMiddleBet({
    backOdds: input.backOdds,
    layOdds: input.layOdds,
    backStake: input.backStake,
    commission: input.commission
  });
  
  // Calculate specific middle scenarios based on event type
  const middleScenarios = generateMiddleScenarios(input);
  
  // Find optimal middle outcome
  const optimalScenario = middleScenarios.reduce((best, current) => 
    current.profit > best.profit ? current : best
  );

  return {
    ...basicResult,
    middleScenarios,
    optimalMiddleOutcome: optimalScenario.description
  };
}

/**
 * Generate middle scenarios for handicap/totals betting
 */
function generateMiddleScenarios(input: HandicapMiddleInput): Array<{
  description: string;
  probability: number;
  profit: number;
}> {
  const { eventType, backLine, layLine, backOdds, layOdds, backStake } = input;
  
  const scenarios: Array<{
    description: string;
    probability: number;
    profit: number;
  }> = [];
  
  if (eventType === 'handicap') {
    // For handicap betting (e.g., back -1.5, lay -0.5)
    // Middle occurs when team wins by exactly 1 goal
    const middleMargin = Math.abs(backLine - layLine);
    
    if (middleMargin === 1) {
      scenarios.push({
        description: `Team wins by exactly ${Math.abs(backLine)} goal(s)`,
        probability: 0.25, // Estimated probability
        profit: (backStake * backOdds) + (backStake / layOdds) - (2 * backStake)
      });
    }
  } else if (eventType === 'total_goals' || eventType === 'total_points') {
    // For totals betting (e.g., back Over 2.5, lay Over 1.5)
    const range = Math.abs(backLine - layLine);
    
    for (let i = 0; i < range; i++) {
      const totalValue = Math.min(backLine, layLine) + i + 0.5;
      scenarios.push({
        description: `Exactly ${totalValue} ${eventType === 'total_goals' ? 'goals' : 'points'}`,
        probability: 0.15, // Estimated probability per scenario
        profit: (backStake * backOdds * 0.5) - backStake * 0.5
      });
    }
  }
  
  return scenarios;
}

/**
 * Find optimal stake distribution for middle betting
 */
export function optimizeMiddleStakes(
  backOdds: number,
  layOdds: number,
  totalBankroll: number,
  targetProfit: number,
  commission = 0.05
): {
  backStake: number;
  layStake: number;
  expectedProfit: number;
  profitability: number;
} {
  // Use optimization to find stakes that maximize profit while minimizing risk
  let bestBackStake = 0;
  let bestProfit = -Infinity;
  
  // Test different stake levels
  for (let stakePercent = 0.01; stakePercent <= 0.5; stakePercent += 0.01) {
    const testBackStake = totalBankroll * stakePercent;
    
    try {
      const result = calculateMiddleBet({
        backOdds,
        layOdds,
        backStake: testBackStake,
        commission
      });
      
      if (result.isProfit && result.profitIfMiddle > bestProfit && result.totalStakeRequired <= totalBankroll) {
        bestProfit = result.profitIfMiddle;
        bestBackStake = testBackStake;
      }
    } catch (error) {
      continue; // Skip invalid combinations
    }
  }
  
  if (bestBackStake === 0) {
    throw new Error('No profitable middle betting opportunity found within bankroll constraints');
  }
  
  const finalResult = calculateMiddleBet({
    backOdds,
    layOdds,
    backStake: bestBackStake,
    commission
  });
  
  return {
    backStake: bestBackStake,
    layStake: finalResult.layStake,
    expectedProfit: finalResult.profitIfMiddle,
    profitability: finalResult.roi
  };
}

/**
 * Validate middle betting inputs
 */
export function validateMiddleBetInputs(
  backOdds: number,
  layOdds: number,
  backStake: number
): string[] {
  const errors: string[] = [];
  
  if (backOdds <= 1) errors.push('Back odds must be greater than 1.0');
  if (layOdds <= 1) errors.push('Lay odds must be greater than 1.0');
  if (backStake <= 0) errors.push('Back stake must be positive');
  if (layOdds <= backOdds) errors.push('Lay odds must be higher than back odds for middle opportunity');
  
  const oddsGap = layOdds - backOdds;
  if (oddsGap < 0.2) errors.push('Odds gap too small for meaningful middle opportunity');
  if (oddsGap > 5) errors.push('Odds gap very large - verify odds are correct');
  
  return errors;
}