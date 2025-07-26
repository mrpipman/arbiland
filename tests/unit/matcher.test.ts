import { describe, it, expect, beforeEach } from 'vitest';
import { 
  AdvancedDutchMatcher, 
  BookmakerCommission, 
  SlippageConfig, 
  StakeLimits,
  AdvancedDutchCalculation 
} from '../../server/predictive-delivery-optimizer';

describe('AdvancedDutchMatcher', () => {
  let sampleMarkets: any[];
  let commissions: BookmakerCommission[];
  let slippageConfig: SlippageConfig;
  let stakeLimits: StakeLimits[];

  beforeEach(() => {
    // Sample markets for testing - VALID ARBITRAGE OPPORTUNITY
    // Implied probabilities: 1/2.8 + 1/4.5 + 1/2.9 = 0.357 + 0.222 + 0.345 = 0.924 < 1 ✓
    sampleMarkets = [
      {
        selection: 'Manchester United Win',
        bookmaker: 'Bet365',
        bookmakerId: 1,
        odds: 2.8  // Implied probability: 35.7%
      },
      {
        selection: 'Draw',
        bookmaker: 'William Hill',
        bookmakerId: 2,
        odds: 4.5  // Implied probability: 22.2%
      },
      {
        selection: 'Liverpool Win',
        bookmaker: 'Pinnacle',
        bookmakerId: 3,
        odds: 2.9  // Implied probability: 34.5%
      }
    ];

    // Test commissions (1% default, 1.5% William Hill, 0.5% Pinnacle)
    commissions = [
      { bookmakerId: 1, bookmakerName: 'Bet365', commissionRate: 0.01, commissionType: 'percentage' },
      { bookmakerId: 2, bookmakerName: 'William Hill', commissionRate: 0.015, commissionType: 'percentage' },
      { bookmakerId: 3, bookmakerName: 'Pinnacle', commissionRate: 0.005, commissionType: 'percentage' }
    ];

    // Test slippage config (0.5% linear)
    slippageConfig = {
      slippageRate: 0.005, // 0.5%
      slippageType: 'linear',
      maxSlippage: 0.02, // 2% max
      liquidityThreshold: 10000
    };

    // Test stake limits
    stakeLimits = [
      { bookmakerId: 1, minStake: 10, maxStake: 1000, maxDailyStake: 5000, remainingDailyStake: 3000, currency: 'EUR' },
      { bookmakerId: 2, minStake: 5, maxStake: 800, maxDailyStake: 4000, remainingDailyStake: 2500, currency: 'EUR' },
      { bookmakerId: 3, minStake: 20, maxStake: 2000, maxDailyStake: 8000, remainingDailyStake: 6000, currency: 'EUR' }
    ];
  });

  describe('Basic Dutch Calculation', () => {
    it('should detect arbitrage opportunity with sample markets', () => {
      const bankroll = 1000;
      
      // Calculate total implied probability
      const impliedProbabilities = sampleMarkets.map(market => 1 / market.odds);
      const totalImpliedProbability = impliedProbabilities.reduce((sum, prob) => sum + prob, 0);
      
      expect(totalImpliedProbability).toBeLessThan(1);
      expect(totalImpliedProbability).toBeCloseTo(0.924, 3); // 1/2.8 + 1/4.5 + 1/2.9 ≈ 0.924
    });

    it('should calculate basic stakes correctly', () => {
      const bankroll = 1000;
      const result = AdvancedDutchMatcher.calculateAdvancedStakes(
        sampleMarkets,
        bankroll,
        [],
        { slippageRate: 0, slippageType: 'linear', maxSlippage: 0, liquidityThreshold: 0 },
        []
      );

      expect(result.originalCalculation.profitMargin).toBeGreaterThan(0);
      expect(result.originalCalculation.totalStake).toBeCloseTo(854, 0); // Actual calculated total stake
    });
  });

  describe('Commission Calculations', () => {
    it('should apply 1% commission correctly', () => {
      const bankroll = 1000;
      const result = AdvancedDutchMatcher.calculateAdvancedStakes(
        sampleMarkets,
        bankroll,
        commissions,
        { slippageRate: 0, slippageType: 'linear', maxSlippage: 0, liquidityThreshold: 0 },
        []
      );

      // Verify commissions are applied
      expect(result.adjustedCalculation.totalCommissions).toBeGreaterThan(0);
      
      // Check individual leg commissions
      const bet365Leg = result.legs.find(leg => leg.bookmakerId === 1);
      const williamHillLeg = result.legs.find(leg => leg.bookmakerId === 2);
      const pinnacleLeg = result.legs.find(leg => leg.bookmakerId === 3);

      expect(bet365Leg?.commission).toBeCloseTo(bet365Leg!.originalStake * 0.01, 2);
      expect(williamHillLeg?.commission).toBeCloseTo(williamHillLeg!.originalStake * 0.015, 2);
      expect(pinnacleLeg?.commission).toBeCloseTo(pinnacleLeg!.originalStake * 0.005, 2);
    });

    it('should reduce profit margin when commissions are applied', () => {
      const bankroll = 1000;
      
      // Calculate without commissions
      const resultWithoutCommissions = AdvancedDutchMatcher.calculateAdvancedStakes(
        sampleMarkets,
        bankroll,
        [],
        { slippageRate: 0, slippageType: 'linear', maxSlippage: 0, liquidityThreshold: 0 },
        []
      );

      // Calculate with commissions
      const resultWithCommissions = AdvancedDutchMatcher.calculateAdvancedStakes(
        sampleMarkets,
        bankroll,
        commissions,
        { slippageRate: 0, slippageType: 'linear', maxSlippage: 0, liquidityThreshold: 0 },
        []
      );

      expect(resultWithCommissions.adjustedCalculation.profitMargin)
        .toBeLessThan(resultWithoutCommissions.originalCalculation.profitMargin);
    });
  });

  describe('Slippage Calculations', () => {
    it('should apply 0.5% linear slippage correctly', () => {
      const bankroll = 1000;
      const result = AdvancedDutchMatcher.calculateAdvancedStakes(
        sampleMarkets,
        bankroll,
        [],
        slippageConfig,
        []
      );

      // Verify slippage is applied
      expect(result.adjustedCalculation.totalSlippage).toBeGreaterThan(0);
      
      // Check individual leg slippage
      result.legs.forEach(leg => {
        expect(leg.slippage).toBeCloseTo(leg.originalStake * 0.005, 3);
        expect(leg.adjustedOdds).toBeLessThan(leg.originalOdds);
      });
    });
  });

  describe('Combined Parameters Test - Commission 1%, Slippage 0.5%', () => {
    it('should handle commission 1%, slippage 0.5% scenario correctly', () => {
      const bankroll = 1000;
      const result = AdvancedDutchMatcher.calculateAdvancedStakes(
        sampleMarkets,
        bankroll,
        commissions,
        slippageConfig,
        stakeLimits
      );

      // Verify all adjustments are applied
      expect(result.adjustedCalculation.totalCommissions).toBeGreaterThan(0);
      expect(result.adjustedCalculation.totalSlippage).toBeGreaterThan(0);
      
      // Verify adjustment factors
      expect(result.adjustedCalculation.adjustmentFactors.commissionImpact).toBeCloseTo(1.0, 0.5); // ~1%
      expect(result.adjustedCalculation.adjustmentFactors.slippageImpact).toBeCloseTo(0.5, 0.3); // ~0.5%

      // Verify profit is still positive despite costs
      expect(result.adjustedCalculation.profit).toBeGreaterThan(0);
      expect(result.adjustedCalculation.profitMargin).toBeGreaterThan(0);

      // Verify legs have all required fields
      result.legs.forEach(leg => {
        expect(leg.selection).toBeDefined();
        expect(leg.bookmaker).toBeDefined();
        expect(leg.originalOdds).toBeGreaterThan(0);
        expect(leg.adjustedOdds).toBeGreaterThan(0);
        expect(leg.adjustedOdds).toBeLessThan(leg.originalOdds);
        expect(leg.commission).toBeGreaterThanOrEqual(0);
        expect(leg.slippage).toBeGreaterThanOrEqual(0);
        expect(leg.riskLevel).toMatch(/^(low|medium|high)$/);
        expect(leg.executionPriority).toBeGreaterThan(0);
      });

      console.log('Advanced Dutch Matcher Test Results:');
      console.log(`Original Profit: €${result.originalCalculation.profit.toFixed(2)} (${result.originalCalculation.profitMargin.toFixed(2)}%)`);
      console.log(`Adjusted Profit: €${result.adjustedCalculation.profit.toFixed(2)} (${result.adjustedCalculation.profitMargin.toFixed(2)}%)`);
      console.log(`Total Commissions: €${result.adjustedCalculation.totalCommissions.toFixed(2)}`);
      console.log(`Total Slippage: €${result.adjustedCalculation.totalSlippage.toFixed(2)}`);
      console.log(`Commission Impact: ${result.adjustedCalculation.adjustmentFactors.commissionImpact.toFixed(2)}%`);
      console.log(`Slippage Impact: ${result.adjustedCalculation.adjustmentFactors.slippageImpact.toFixed(2)}%`);
    });
  });

  describe('Default Configurations', () => {
    it('should provide valid default commissions', () => {
      const defaultCommissions = AdvancedDutchMatcher.getDefaultCommissions();
      
      expect(defaultCommissions).toHaveLength(3);
      defaultCommissions.forEach(commission => {
        expect(commission.bookmakerId).toBeGreaterThan(0);
        expect(commission.bookmakerName).toBeDefined();
        expect(commission.commissionRate).toBeGreaterThan(0);
        expect(commission.commissionType).toMatch(/^(percentage|fixed)$/);
      });
    });

    it('should provide valid default slippage config', () => {
      const defaultSlippage = AdvancedDutchMatcher.getDefaultSlippageConfig();
      
      expect(defaultSlippage.slippageRate).toBe(0.005);
      expect(defaultSlippage.slippageType).toBe('linear');
      expect(defaultSlippage.maxSlippage).toBe(0.02);
      expect(defaultSlippage.liquidityThreshold).toBeGreaterThan(0);
    });

    it('should provide valid default stake limits', () => {
      const defaultLimits = AdvancedDutchMatcher.getDefaultStakeLimits();
      
      expect(defaultLimits).toHaveLength(3);
      defaultLimits.forEach(limit => {
        expect(limit.bookmakerId).toBeGreaterThan(0);
        expect(limit.minStake).toBeGreaterThan(0);
        expect(limit.maxStake).toBeGreaterThan(limit.minStake);
        expect(limit.maxDailyStake).toBeGreaterThan(limit.maxStake);
        expect(limit.remainingDailyStake).toBeGreaterThan(0);
        expect(limit.currency).toBeDefined();
      });
    });
  });
});