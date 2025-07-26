import { describe, it, expect, beforeEach } from 'vitest';

// Mock Kelly Criterion calculator
class KellyCriterionCalculator {
  calculateKellyFraction(odds: number, trueProbability: number): number {
    const decimalOdds = odds;
    const impliedProbability = 1 / decimalOdds;
    const edge = trueProbability - impliedProbability;
    const kellyFraction = edge / (decimalOdds - 1);
    return Math.max(0, kellyFraction);
  }

  calculateOptimalStake(
    bankroll: number,
    odds: number,
    trueProbability: number,
    maxFraction: number = 0.25
  ): number {
    const kellyFraction = this.calculateKellyFraction(odds, trueProbability);
    const cappedFraction = Math.min(kellyFraction, maxFraction);
    return bankroll * cappedFraction;
  }

  calculateExpectedValue(stake: number, odds: number, trueProbability: number): number {
    const winAmount = stake * (odds - 1);
    const loseAmount = stake;
    return trueProbability * winAmount - (1 - trueProbability) * loseAmount;
  }

  calculateMultiLegKelly(
    bankroll: number,
    legs: Array<{ odds: number; trueProbability: number }>,
    maxFraction: number = 0.25
  ): Array<{ stake: number; expectedValue: number; kellyFraction: number }> {
    return legs.map(leg => {
      const kellyFraction = this.calculateKellyFraction(leg.odds, leg.trueProbability);
      const cappedFraction = Math.min(kellyFraction, maxFraction);
      const stake = bankroll * cappedFraction;
      const expectedValue = this.calculateExpectedValue(stake, leg.odds, leg.trueProbability);
      
      return {
        stake,
        expectedValue,
        kellyFraction,
      };
    });
  }
}

describe('Kelly Criterion Calculator', () => {
  let calculator: KellyCriterionCalculator;

  beforeEach(() => {
    calculator = new KellyCriterionCalculator();
  });

  describe('calculateKellyFraction', () => {
    it('should calculate correct Kelly fraction for positive edge', () => {
      // Example: 2.1 odds with 60% true probability
      const odds = 2.1;
      const trueProbability = 0.6;
      const kellyFraction = calculator.calculateKellyFraction(odds, trueProbability);
      
      // Expected: (0.6 - 1/2.1) / (2.1 - 1) = (0.6 - 0.476) / 1.1 ≈ 0.113
      expect(kellyFraction).toBeCloseTo(0.113, 3);
    });

    it('should return 0 for negative edge', () => {
      // Example: 2.1 odds with 40% true probability (negative edge)
      const odds = 2.1;
      const trueProbability = 0.4;
      const kellyFraction = calculator.calculateKellyFraction(odds, trueProbability);
      
      expect(kellyFraction).toBe(0);
    });

    it('should handle even money odds correctly', () => {
      // Example: 2.0 odds (even money) with 55% true probability
      const odds = 2.0;
      const trueProbability = 0.55;
      const kellyFraction = calculator.calculateKellyFraction(odds, trueProbability);
      
      // Expected: (0.55 - 0.5) / 1 = 0.05
      expect(kellyFraction).toBeCloseTo(0.05, 3);
    });
  });

  describe('calculateOptimalStake', () => {
    it('should calculate correct stake for given bankroll', () => {
      const bankroll = 1000;
      const odds = 2.5;
      const trueProbability = 0.5;
      const stake = calculator.calculateOptimalStake(bankroll, odds, trueProbability);
      
      expect(stake).toBeGreaterThan(0);
      expect(stake).toBeLessThanOrEqual(bankroll * 0.25); // Max 25% of bankroll
    });

    it('should respect maximum fraction limit', () => {
      const bankroll = 1000;
      const odds = 3.0;
      const trueProbability = 0.8; // Very high probability
      const maxFraction = 0.1; // 10% max
      const stake = calculator.calculateOptimalStake(bankroll, odds, trueProbability, maxFraction);
      
      expect(stake).toBeLessThanOrEqual(bankroll * maxFraction);
    });

    it('should return 0 stake for negative edge bets', () => {
      const bankroll = 1000;
      const odds = 2.0;
      const trueProbability = 0.4; // Negative edge
      const stake = calculator.calculateOptimalStake(bankroll, odds, trueProbability);
      
      expect(stake).toBe(0);
    });
  });

  describe('calculateExpectedValue', () => {
    it('should calculate positive expected value for good bets', () => {
      const stake = 100;
      const odds = 2.5;
      const trueProbability = 0.5;
      const ev = calculator.calculateExpectedValue(stake, odds, trueProbability);
      
      // Expected: 0.5 * (100 * 1.5) - 0.5 * 100 = 75 - 50 = 25
      expect(ev).toBeCloseTo(25, 1);
    });

    it('should calculate negative expected value for bad bets', () => {
      const stake = 100;
      const odds = 2.0;
      const trueProbability = 0.4;
      const ev = calculator.calculateExpectedValue(stake, odds, trueProbability);
      
      // Expected: 0.4 * 100 - 0.6 * 100 = 40 - 60 = -20
      expect(ev).toBeCloseTo(-20, 1);
    });
  });

  describe('calculateMultiLegKelly', () => {
    it('should calculate Kelly for multiple legs', () => {
      const bankroll = 1000;
      const legs = [
        { odds: 2.1, trueProbability: 0.55 },
        { odds: 1.9, trueProbability: 0.6 },
        { odds: 2.5, trueProbability: 0.45 },
      ];
      
      const results = calculator.calculateMultiLegKelly(bankroll, legs);
      
      expect(results).toHaveLength(3);
      
      // First leg should have positive stakes (positive edge)
      expect(results[0].stake).toBeGreaterThan(0);
      expect(results[0].expectedValue).toBeGreaterThan(0);
      
      // Second leg should have positive stakes (positive edge)
      expect(results[1].stake).toBeGreaterThan(0);
      expect(results[1].expectedValue).toBeGreaterThan(0);
      
      // Third leg should have 0 stakes (negative edge)
      expect(results[2].stake).toBe(0);
      expect(results[2].expectedValue).toBeLessThanOrEqual(0);
    });

    it('should respect max fraction across all legs', () => {
      const bankroll = 1000;
      const maxFraction = 0.1;
      const legs = [
        { odds: 5.0, trueProbability: 0.8 }, // Very favorable bet
      ];
      
      const results = calculator.calculateMultiLegKelly(bankroll, legs, maxFraction);
      
      expect(results[0].stake).toBeLessThanOrEqual(bankroll * maxFraction);
    });
  });

  describe('Edge cases', () => {
    it('should handle odds of 1 (no profit)', () => {
      const odds = 1.0;
      const trueProbability = 0.9;
      const kellyFraction = calculator.calculateKellyFraction(odds, trueProbability);
      
      expect(kellyFraction).toBe(0);
    });

    it('should handle 100% true probability', () => {
      const odds = 2.0;
      const trueProbability = 1.0;
      const kellyFraction = calculator.calculateKellyFraction(odds, trueProbability);
      
      // Should suggest betting entire bankroll (before max fraction cap)
      expect(kellyFraction).toBeCloseTo(1.0, 3);
    });

    it('should handle 0% true probability', () => {
      const odds = 2.0;
      const trueProbability = 0.0;
      const kellyFraction = calculator.calculateKellyFraction(odds, trueProbability);
      
      expect(kellyFraction).toBe(0);
    });

    it('should handle very high odds', () => {
      const odds = 100.0;
      const trueProbability = 0.02; // 2% true probability
      const kellyFraction = calculator.calculateKellyFraction(odds, trueProbability);
      
      // Expected: (0.02 - 0.01) / 99 ≈ 0.000101
      expect(kellyFraction).toBeCloseTo(0.000101, 6);
    });
  });
});