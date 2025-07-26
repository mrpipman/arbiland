/**
 * Kelly Criterion Implementation for Optimal Bet Sizing
 * 
 * The Kelly Criterion formula: f* = (bp - q) / b
 * Where:
 * - f* = fraction of bankroll to bet
 * - b = odds received on the wager (decimal odds - 1)
 * - p = probability of winning
 * - q = probability of losing (1 - p)
 */

export interface KellyInput {
  odds: number; // Decimal odds (e.g., 2.5)
  trueProbability: number; // True probability of winning (0-1)
  bankroll: number; // Total bankroll amount
  maxFraction?: number; // Maximum fraction to bet (default: 0.25)
}

export interface KellyResult {
  kellyFraction: number; // Optimal fraction to bet
  recommendedStake: number; // Actual stake amount
  expectedValue: number; // Expected value of the bet
  bettingEdge: number; // Edge over the bookmaker
  isPositiveEV: boolean; // Whether bet has positive expected value
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'EXTREME';
  warnings: string[];
}

export interface MultiLegKellyInput {
  legs: Array<{
    odds: number;
    trueProbability: number;
    selection: string;
    bookmaker: string;
  }>;
  bankroll: number;
  maxFraction?: number;
}

export interface MultiLegKellyResult {
  totalKellyFraction: number;
  totalRecommendedStake: number;
  legs: Array<{
    selection: string;
    bookmaker: string;
    kellyFraction: number;
    recommendedStake: number;
    expectedValue: number;
    bettingEdge: number;
  }>;
  combinedExpectedValue: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'EXTREME';
  warnings: string[];
}

/**
 * Calculate Kelly Criterion for a single bet
 */
export function calculateKellyCriterion(input: KellyInput): KellyResult {
  const { odds, trueProbability, bankroll, maxFraction = 0.25 } = input;
  
  // Validate inputs
  if (odds <= 1) {
    throw new Error('Odds must be greater than 1');
  }
  if (trueProbability <= 0 || trueProbability >= 1) {
    throw new Error('True probability must be between 0 and 1');
  }
  if (bankroll <= 0) {
    throw new Error('Bankroll must be positive');
  }

  // Calculate Kelly fraction: f* = (bp - q) / b
  const b = odds - 1; // Net odds
  const p = trueProbability;
  const q = 1 - p;
  
  const kellyFraction = (b * p - q) / b;
  
  // Apply maximum fraction limit (fractional Kelly)
  const limitedKellyFraction = Math.max(0, Math.min(kellyFraction, maxFraction));
  
  // Calculate derived metrics
  const recommendedStake = limitedKellyFraction * bankroll;
  const impliedProbability = 1 / odds;
  const bettingEdge = trueProbability - impliedProbability;
  const expectedValue = (trueProbability * (odds - 1) - (1 - trueProbability)) * recommendedStake;
  const isPositiveEV = expectedValue > 0;
  
  // Determine risk level
  let riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'EXTREME';
  if (limitedKellyFraction <= 0.05) riskLevel = 'LOW';
  else if (limitedKellyFraction <= 0.15) riskLevel = 'MEDIUM';
  else if (limitedKellyFraction <= 0.25) riskLevel = 'HIGH';
  else riskLevel = 'EXTREME';
  
  // Generate warnings
  const warnings: string[] = [];
  if (kellyFraction <= 0) {
    warnings.push('Negative Kelly fraction - bet has negative expected value');
  }
  if (kellyFraction > maxFraction) {
    warnings.push(`Kelly fraction reduced from ${(kellyFraction * 100).toFixed(1)}% to ${(maxFraction * 100).toFixed(1)}% (fractional Kelly)`);
  }
  if (bettingEdge < 0.02) {
    warnings.push('Small betting edge - consider higher confidence threshold');
  }
  if (limitedKellyFraction > 0.2) {
    warnings.push('High stake recommended - consider reducing for bankroll protection');
  }

  return {
    kellyFraction: limitedKellyFraction,
    recommendedStake,
    expectedValue,
    bettingEdge,
    isPositiveEV,
    riskLevel,
    warnings
  };
}

/**
 * Calculate Kelly Criterion for multiple correlated bets (SureBets/Dutch betting)
 */
export function calculateMultiLegKelly(input: MultiLegKellyInput): MultiLegKellyResult {
  const { legs, bankroll, maxFraction = 0.25 } = input;
  
  if (legs.length < 2) {
    throw new Error('Multi-leg Kelly requires at least 2 legs');
  }

  // Calculate individual Kelly fractions
  const kellyLegs = legs.map(leg => {
    const kellyResult = calculateKellyCriterion({
      odds: leg.odds,
      trueProbability: leg.trueProbability,
      bankroll,
      maxFraction
    });
    
    return {
      selection: leg.selection,
      bookmaker: leg.bookmaker,
      kellyFraction: kellyResult.kellyFraction,
      recommendedStake: kellyResult.recommendedStake,
      expectedValue: kellyResult.expectedValue,
      bettingEdge: kellyResult.bettingEdge
    };
  });

  // For correlated bets, we need to adjust the Kelly fractions
  // This is a simplified approach - in practice, you'd need covariance matrix
  const totalKellyFraction = Math.min(
    kellyLegs.reduce((sum, leg) => sum + leg.kellyFraction, 0),
    maxFraction
  );
  
  // Proportionally adjust individual stakes to fit within total Kelly
  const totalUnadjustedStake = kellyLegs.reduce((sum, leg) => sum + leg.recommendedStake, 0);
  const scalingFactor = totalUnadjustedStake > 0 ? (totalKellyFraction * bankroll) / totalUnadjustedStake : 0;
  
  const adjustedLegs = kellyLegs.map(leg => ({
    ...leg,
    kellyFraction: leg.kellyFraction * scalingFactor,
    recommendedStake: leg.recommendedStake * scalingFactor
  }));

  const totalRecommendedStake = adjustedLegs.reduce((sum, leg) => sum + leg.recommendedStake, 0);
  const combinedExpectedValue = adjustedLegs.reduce((sum, leg) => sum + leg.expectedValue, 0);
  
  // Determine overall risk level
  let riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'EXTREME';
  if (totalKellyFraction <= 0.05) riskLevel = 'LOW';
  else if (totalKellyFraction <= 0.15) riskLevel = 'MEDIUM';
  else if (totalKellyFraction <= 0.25) riskLevel = 'HIGH';
  else riskLevel = 'EXTREME';
  
  // Generate warnings
  const warnings: string[] = [];
  if (combinedExpectedValue <= 0) {
    warnings.push('Combined expected value is not positive');
  }
  if (totalKellyFraction >= maxFraction) {
    warnings.push('Total Kelly fraction at maximum - consider reducing individual bets');
  }
  if (adjustedLegs.some(leg => leg.bettingEdge < 0.01)) {
    warnings.push('Some legs have very small betting edges');
  }

  return {
    totalKellyFraction,
    totalRecommendedStake,
    legs: adjustedLegs,
    combinedExpectedValue,
    riskLevel,
    warnings
  };
}

/**
 * Estimate true probability from bookmaker odds by removing margin
 */
export function estimateTrueProbability(odds: number[], marginRemovalMethod: 'proportional' | 'odds_ratio' = 'proportional'): number[] {
  const impliedProbabilities = odds.map(odd => 1 / odd);
  const totalImplied = impliedProbabilities.reduce((sum, prob) => sum + prob, 0);
  const overround = totalImplied - 1;
  
  if (marginRemovalMethod === 'proportional') {
    // Proportional margin removal
    return impliedProbabilities.map(prob => prob / totalImplied);
  } else {
    // Odds ratio method (Shin method approximation)
    const factor = 1 / totalImplied;
    return impliedProbabilities.map(prob => prob * factor);
  }
}

/**
 * Calculate betting edge (difference between true and implied probability)
 */
export function calculateBettingEdge(odds: number, trueProbability: number): number {
  const impliedProbability = 1 / odds;
  return trueProbability - impliedProbability;
}

/**
 * Validate Kelly Criterion inputs
 */
export function validateKellyInputs(odds: number, trueProbability: number, bankroll: number): string[] {
  const errors: string[] = [];
  
  if (odds <= 1) errors.push('Odds must be greater than 1.0');
  if (trueProbability <= 0 || trueProbability >= 1) errors.push('True probability must be between 0 and 1');
  if (bankroll <= 0) errors.push('Bankroll must be positive');
  if (trueProbability <= (1 / odds)) errors.push('True probability must be higher than implied probability for positive EV');
  
  return errors;
}