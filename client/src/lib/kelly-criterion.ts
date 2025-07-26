/**
 * Kelly Criterion implementation for optimal betting stake calculation
 * Formula: f* = (bp - q) / b
 * where:
 * - f* = fraction of capital to wager (Kelly fraction)
 * - b = odds received on the wager (decimal odds - 1)
 * - p = probability of winning
 * - q = probability of losing (1 - p)
 */

export interface KellyInput {
  odds: number; // Decimal odds (e.g., 2.5)
  probability: number; // True probability of winning (0-1)
  bankroll: number; // Total available bankroll
  maxKelly?: number; // Maximum Kelly fraction (default 0.25 for fractional Kelly)
}

export interface KellyResult {
  kellyFraction: number; // Optimal fraction of bankroll to bet
  optimalStake: number; // Actual stake amount
  expectedValue: number; // Expected value of the bet
  edgePercentage: number; // Betting edge percentage
  isPositiveExpectedValue: boolean; // Whether bet has positive EV
  recommendation: 'bet' | 'avoid' | 'small'; // Betting recommendation
}

/**
 * Calculate Kelly Criterion optimal stake
 */
export function calculateKelly(input: KellyInput): KellyResult {
  const { odds, probability, bankroll, maxKelly = 0.25 } = input;
  
  // Convert decimal odds to profit multiplier (b in Kelly formula)
  const b = odds - 1;
  
  // Probability of losing
  const q = 1 - probability;
  
  // Kelly fraction: f* = (bp - q) / b
  const rawKellyFraction = (b * probability - q) / b;
  
  // Apply fractional Kelly (cap at maxKelly to reduce variance)
  const kellyFraction = Math.max(0, Math.min(rawKellyFraction, maxKelly));
  
  // Calculate optimal stake
  const optimalStake = kellyFraction * bankroll;
  
  // Expected value calculation
  const expectedValue = (probability * (odds - 1) - (1 - probability)) * optimalStake;
  
  // Betting edge (difference between true probability and implied probability)
  const impliedProbability = 1 / odds;
  const edgePercentage = (probability - impliedProbability) * 100;
  
  // Determine recommendation
  let recommendation: 'bet' | 'avoid' | 'small';
  if (rawKellyFraction <= 0) {
    recommendation = 'avoid';
  } else if (rawKellyFraction < 0.02) {
    recommendation = 'small';
  } else {
    recommendation = 'bet';
  }
  
  return {
    kellyFraction,
    optimalStake,
    expectedValue,
    edgePercentage,
    isPositiveExpectedValue: expectedValue > 0,
    recommendation
  };
}

/**
 * Calculate implied probability from decimal odds
 */
export function getImpliedProbability(odds: number): number {
  return 1 / odds;
}

/**
 * Convert probability to decimal odds
 */
export function probabilityToOdds(probability: number): number {
  return 1 / probability;
}

/**
 * Calculate Kelly stakes for multiple legs of a SureBet
 * Distributes bankroll optimally across all legs using Kelly Criterion
 */
export function calculateMultiLegKelly(
  legs: Array<{
    odds: number;
    trueProbability: number;
    bookmaker: string;
    selection: string;
  }>,
  totalBankroll: number,
  maxKelly: number = 0.25
): Array<{
  bookmaker: string;
  selection: string;
  odds: number;
  kellyStake: number;
  kellyFraction: number;
  expectedValue: number;
  edgePercentage: number;
}> {
  // Calculate Kelly for each leg
  const kellyResults = legs.map(leg => {
    const kelly = calculateKelly({
      odds: leg.odds,
      probability: leg.trueProbability,
      bankroll: totalBankroll,
      maxKelly
    });
    
    return {
      bookmaker: leg.bookmaker,
      selection: leg.selection,
      odds: leg.odds,
      kellyStake: kelly.optimalStake,
      kellyFraction: kelly.kellyFraction,
      expectedValue: kelly.expectedValue,
      edgePercentage: kelly.edgePercentage
    };
  });
  
  // Check if total Kelly fractions exceed 1 (over-betting)
  const totalKellyFraction = kellyResults.reduce((sum, result) => sum + result.kellyFraction, 0);
  
  // If over-betting, scale down proportionally
  if (totalKellyFraction > 1) {
    const scaleFactor = 1 / totalKellyFraction;
    kellyResults.forEach(result => {
      result.kellyFraction *= scaleFactor;
      result.kellyStake *= scaleFactor;
    });
  }
  
  return kellyResults;
}

/**
 * Calculate true probability from SureBet arbitrage opportunity
 * Uses the "fair odds" method to estimate true probabilities
 */
export function estimateTrueProbabilities(
  legs: Array<{ odds: number; selection: string }>
): Array<{ selection: string; trueProbability: number }> {
  // Calculate implied probabilities
  const impliedProbs = legs.map(leg => ({
    selection: leg.selection,
    impliedProbability: 1 / leg.odds
  }));
  
  // Sum of implied probabilities (should be < 1 for SureBet)
  const totalImplied = impliedProbs.reduce((sum, p) => sum + p.impliedProbability, 0);
  
  // Normalize to get fair probabilities (remove bookmaker margin)
  const trueProbabilities = impliedProbs.map(p => ({
    selection: p.selection,
    trueProbability: p.impliedProbability / totalImplied
  }));
  
  return trueProbabilities;
}

/**
 * Validate Kelly inputs for safety
 */
export function validateKellyInputs(inputs: KellyInput[]): {
  isValid: boolean;
  warnings: string[];
  errors: string[];
} {
  const warnings: string[] = [];
  const errors: string[] = [];
  
  inputs.forEach((input, index) => {
    // Check for valid probability range
    if (input.probability < 0 || input.probability > 1) {
      errors.push(`Leg ${index + 1}: Probability must be between 0 and 1`);
    }
    
    // Check for minimum odds
    if (input.odds < 1.01) {
      errors.push(`Leg ${index + 1}: Odds too low (minimum 1.01)`);
    }
    
    // Check for maximum reasonable odds
    if (input.odds > 1000) {
      warnings.push(`Leg ${index + 1}: Very high odds (${input.odds}) - check for errors`);
    }
    
    // Check for positive bankroll
    if (input.bankroll <= 0) {
      errors.push(`Leg ${index + 1}: Bankroll must be positive`);
    }
    
    // Warning for very high Kelly fractions
    const kelly = calculateKelly(input);
    if (kelly.kellyFraction > 0.5) {
      warnings.push(`Leg ${index + 1}: High Kelly fraction (${(kelly.kellyFraction * 100).toFixed(1)}%) - consider fractional Kelly`);
    }
  });
  
  return {
    isValid: errors.length === 0,
    warnings,
    errors
  };
}