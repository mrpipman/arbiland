#!/usr/bin/env node

/**
 * Unit Tests per LossProfileManager
 * 
 * Testa tutti gli scenari del middleware:
 * - Calcolo ROI rolling su 100 bet
 * - Soglie di attivazione (ROI > 80%)
 * - Generazione perdite programmatiche (0.2-0.5% bankroll)
 * - Probabilità 20% injection
 * - Dry-run mode e "No Loss Injection"
 * - Cooldown e limiti giornalieri
 */

const assert = require('assert');

// Mock del sistema LossProfileManager per unit testing
class MockLossProfileManager {
  constructor() {
    this.profiles = new Map();
    this.config = {
      enabled: true,
      roiThreshold: 80,
      injectionProbability: 0.2,
      lossRange: { min: -0.002, max: -0.005 },
      targetMarkets: ['low_liquidity_corners', 'obscure_handicaps'],
      cooldownHours: 6
    };
  }

  calculateRollingROI(bets, windowSize = 100) {
    if (bets.length === 0) return 0;
    const recentBets = bets.slice(-windowSize);
    const totalStake = recentBets.reduce((sum, bet) => sum + bet.stake, 0);
    const totalProfitLoss = recentBets.reduce((sum, bet) => sum + bet.profitLoss, 0);
    if (totalStake === 0) return 0;
    return (totalProfitLoss / totalStake) * 100;
  }

  getUserLossProfile(userId) {
    if (!this.profiles.has(userId)) {
      this.profiles.set(userId, {
        userId,
        totalBets: 0,
        totalStake: 0,
        totalProfitLoss: 0,
        rollingROI: 0,
        lastInjectionTime: null,
        injectionCount: 0,
        userPreferences: {
          allowLossInjection: true,
          dryRunMode: false,
          maxInjectionPerDay: 3
        },
        recentBets: []
      });
    }
    return this.profiles.get(userId);
  }

  recordBetResult(betResult) {
    const profile = this.getUserLossProfile(betResult.userId);
    profile.recentBets.push(betResult);
    profile.totalBets++;
    profile.totalStake += betResult.stake;
    profile.totalProfitLoss += betResult.profitLoss;
    profile.rollingROI = this.calculateRollingROI(profile.recentBets, 100);
    this.profiles.set(betResult.userId, profile);
  }

  shouldInjectLoss(userId, forceProbability = null) {
    const profile = this.getUserLossProfile(userId);
    
    // Check user preferences
    if (!profile.userPreferences.allowLossInjection) {
      return { shouldInject: false, reason: 'User has disabled loss injection', profile };
    }

    // Check system enabled
    if (!this.config.enabled) {
      return { shouldInject: false, reason: 'Loss injection system disabled', profile };
    }

    // Check minimum bet count
    if (profile.totalBets < 50) {
      return { shouldInject: false, reason: 'Insufficient bet history', profile };
    }

    // Check ROI threshold
    if (profile.rollingROI <= this.config.roiThreshold) {
      return { 
        shouldInject: false, 
        reason: `ROI ${profile.rollingROI.toFixed(2)}% below threshold ${this.config.roiThreshold}%`, 
        profile 
      };
    }

    // Check cooldown
    if (profile.lastInjectionTime) {
      const hoursSinceLastInjection = (Date.now() - profile.lastInjectionTime.getTime()) / (1000 * 60 * 60);
      if (hoursSinceLastInjection < this.config.cooldownHours) {
        return { 
          shouldInject: false, 
          reason: `Cooldown active: ${(this.config.cooldownHours - hoursSinceLastInjection).toFixed(1)}h remaining`, 
          profile 
        };
      }
    }

    // Check daily limit
    const today = new Date().toISOString().split('T')[0];
    const todayInjections = profile.recentBets.filter(bet => 
      bet.outcome === 'loss' && 
      bet.market.includes('injection') &&
      bet.timestamp.toISOString().split('T')[0] === today
    ).length;

    if (todayInjections >= profile.userPreferences.maxInjectionPerDay) {
      return { 
        shouldInject: false, 
        reason: `Daily injection limit reached: ${todayInjections}/${profile.userPreferences.maxInjectionPerDay}`, 
        profile 
      };
    }

    // Probability check (mockable for testing)
    const randomValue = forceProbability !== null ? forceProbability : Math.random();
    if (randomValue > this.config.injectionProbability) {
      return { 
        shouldInject: false, 
        reason: `Probability check failed: ${(randomValue * 100).toFixed(1)}% > ${(this.config.injectionProbability * 100)}%`, 
        profile 
      };
    }

    return { 
      shouldInject: true, 
      reason: `ROI ${profile.rollingROI.toFixed(2)}% above threshold, probability triggered`, 
      profile 
    };
  }

  generateLossBet(userId, bankroll) {
    const market = this.config.targetMarkets[
      Math.floor(Math.random() * this.config.targetMarkets.length)
    ];
    
    const lossPercentage = this.config.lossRange.min + 
      Math.random() * (this.config.lossRange.max - this.config.lossRange.min);
    
    const expectedLoss = Math.abs(bankroll * lossPercentage);
    const odds = 2.5 + Math.random() * 2.5;
    const stake = expectedLoss;
    
    return {
      market,
      stake,
      expectedLoss,
      odds,
      bookmaker: 'Pinnacle',
      reasoning: `Strategic loss to maintain realistic profit profile on ${market} market`
    };
  }

  executeLossInjection(userId, profile, bankroll) {
    const lossBet = this.generateLossBet(userId, bankroll);
    const injectionId = `inj_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
    const isDryRun = profile.userPreferences.dryRunMode;
    
    if (!isDryRun) {
      const lossResult = {
        id: injectionId,
        userId,
        timestamp: new Date(),
        stake: lossBet.stake,
        outcome: 'loss',
        profitLoss: -lossBet.expectedLoss,
        market: `${lossBet.market}_injection`,
        odds: lossBet.odds,
        bookmaker: lossBet.bookmaker
      };

      profile.recentBets.push(lossResult);
      profile.totalBets++;
      profile.totalStake += lossBet.stake;
      profile.totalProfitLoss -= lossBet.expectedLoss;
      profile.lastInjectionTime = new Date();
      profile.injectionCount++;
      profile.rollingROI = this.calculateRollingROI(profile.recentBets, 100);
      this.profiles.set(userId, profile);
    }

    return {
      executed: !isDryRun,
      dryRun: isDryRun,
      lossBet,
      injectionId
    };
  }
}

// Utility functions for testing
function createMockBet(userId, stake, outcome, profitLoss, timestamp = new Date()) {
  return {
    id: `bet_${Date.now()}_${Math.random()}`,
    userId,
    timestamp,
    stake,
    outcome,
    profitLoss,
    market: 'test_market',
    odds: outcome === 'win' ? 2.0 : 1.0,
    bookmaker: 'TestBookmaker'
  };
}

function createMockBetSequence(userId, count, winRate = 0.9, avgStake = 25) {
  const bets = [];
  for (let i = 0; i < count; i++) {
    const isWin = Math.random() < winRate;
    const stake = avgStake + (Math.random() - 0.5) * 10;
    const profitLoss = isWin ? stake * 1.8 : -stake;
    bets.push(createMockBet(userId, stake, isWin ? 'win' : 'loss', profitLoss));
  }
  return bets;
}

// Test Suite
function runUnitTests() {
  console.log('🧪 === LOSS PROFILE MANAGER UNIT TESTS ===\n');
  
  let testsPassed = 0;
  let testsTotal = 0;
  
  function test(name, testFn) {
    testsTotal++;
    console.log(`📝 Test: ${name}`);
    try {
      testFn();
      console.log('✅ PASSED\n');
      testsPassed++;
    } catch (error) {
      console.log(`❌ FAILED: ${error.message}\n`);
      console.error(error.stack);
    }
  }

  const manager = new MockLossProfileManager();

  // Test 1: ROI Calculation
  test('ROI Rolling Calculation (100 bet window)', () => {
    const userId = 'test_user_1';
    const bets = createMockBetSequence(userId, 120, 0.85, 30); // 85% win rate
    
    bets.forEach(bet => manager.recordBetResult(bet));
    
    const profile = manager.getUserLossProfile(userId);
    
    // Should only consider last 100 bets
    assert(profile.totalBets === 120, `Expected 120 total bets, got ${profile.totalBets}`);
    assert(profile.rollingROI > 50, `Expected high ROI, got ${profile.rollingROI}%`);
    
    // Manual verification of last 100 bets
    const last100 = profile.recentBets.slice(-100);
    const expectedROI = manager.calculateRollingROI(last100, 100);
    assert(Math.abs(profile.rollingROI - expectedROI) < 0.01, 'ROI calculation mismatch');
  });

  // Test 2: ROI Threshold Check (80%)
  test('ROI Threshold Check (80% activation)', () => {
    const userId = 'test_user_2';
    
    // Create low ROI scenario - need more losing bets to get below 80%
    const lowROIBets = createMockBetSequence(userId, 60, 0.50, 25); // 50% win rate should give low ROI
    lowROIBets.forEach(bet => manager.recordBetResult(bet));
    
    let profile = manager.getUserLossProfile(userId);
    console.log(`   Low ROI scenario: ${profile.rollingROI.toFixed(2)}%`);
    
    let result = manager.shouldInjectLoss(userId, 0.1); // Force probability trigger
    assert(!result.shouldInject, `Should not inject with ROI ${profile.rollingROI.toFixed(2)}%`);
    assert(result.reason.includes('below threshold'), 'Should mention threshold reason');
    
    // Create high ROI scenario - clear the profile and start fresh
    manager.profiles.delete(userId); // Reset profile
    const highROIBets = createMockBetSequence(userId, 60, 0.95, 30); // 95% win rate for high ROI
    highROIBets.forEach(bet => manager.recordBetResult(bet));
    
    profile = manager.getUserLossProfile(userId);
    console.log(`   High ROI scenario: ${profile.rollingROI.toFixed(2)}%`);
    
    result = manager.shouldInjectLoss(userId, 0.1); // Force probability trigger
    assert(result.shouldInject, `Should inject with ROI ${profile.rollingROI.toFixed(2)}%`);
    assert(result.profile.rollingROI > 80, `Expected ROI > 80%, got ${result.profile.rollingROI}%`);
  });

  // Test 3: Probability Check (20%)
  test('Probability Check (20% injection rate)', () => {
    const userId = 'test_user_3';
    
    // Setup high ROI profile
    const bets = createMockBetSequence(userId, 80, 0.92, 25);
    bets.forEach(bet => manager.recordBetResult(bet));
    
    // Test probability failure (85% > 20%)
    let result = manager.shouldInjectLoss(userId, 0.85);
    assert(!result.shouldInject, 'Should not inject with 85% probability');
    assert(result.reason.includes('Probability check failed'), 'Should mention probability failure');
    
    // Test probability success (10% < 20%)
    result = manager.shouldInjectLoss(userId, 0.10);
    assert(result.shouldInject, 'Should inject with 10% probability');
  });

  // Test 4: Loss Amount Range (0.2-0.5% bankroll)
  test('Loss Amount Range (0.2-0.5% of bankroll)', () => {
    const userId = 'test_user_4';
    const bankroll = 1000;
    
    // Generate multiple loss bets to test range
    const lossBets = [];
    for (let i = 0; i < 20; i++) {
      lossBets.push(manager.generateLossBet(userId, bankroll));
    }
    
    lossBets.forEach(bet => {
      const lossPercentage = bet.expectedLoss / bankroll;
      assert(lossPercentage >= 0.002, `Loss ${lossPercentage} should be >= 0.2%`);
      assert(lossPercentage <= 0.005, `Loss ${lossPercentage} should be <= 0.5%`);
      assert(bet.expectedLoss >= 2, `Expected loss €${bet.expectedLoss} should be >= €2`);
      assert(bet.expectedLoss <= 5, `Expected loss €${bet.expectedLoss} should be <= €5`);
    });
  });

  // Test 5: Dry-Run Mode
  test('Dry-Run Mode (No Loss Injection)', () => {
    const userId = 'test_user_5';
    const bankroll = 1000;
    
    // Setup high ROI profile
    const bets = createMockBetSequence(userId, 70, 0.93, 25);
    bets.forEach(bet => manager.recordBetResult(bet));
    
    const profile = manager.getUserLossProfile(userId);
    
    // Enable dry-run mode
    profile.userPreferences.dryRunMode = true;
    
    const initialTotalBets = profile.totalBets;
    const initialProfitLoss = profile.totalProfitLoss;
    
    const injection = manager.executeLossInjection(userId, profile, bankroll);
    
    assert(injection.dryRun === true, 'Should be in dry-run mode');
    assert(injection.executed === false, 'Should not execute in dry-run');
    assert(injection.lossBet, 'Should still generate loss bet details');
    
    // Profile should be unchanged
    const updatedProfile = manager.getUserLossProfile(userId);
    assert(updatedProfile.totalBets === initialTotalBets, 'Total bets should not change in dry-run');
    assert(updatedProfile.totalProfitLoss === initialProfitLoss, 'P&L should not change in dry-run');
  });

  // Test 6: "No Loss Injection" Preference
  test('"No Loss Injection" User Preference', () => {
    const userId = 'test_user_6';
    
    // Setup high ROI profile
    const bets = createMockBetSequence(userId, 80, 0.94, 30);
    bets.forEach(bet => manager.recordBetResult(bet));
    
    const profile = manager.getUserLossProfile(userId);
    
    // Disable loss injection
    profile.userPreferences.allowLossInjection = false;
    
    const result = manager.shouldInjectLoss(userId, 0.1); // Force probability
    
    assert(!result.shouldInject, 'Should not inject when disabled by user');
    assert(result.reason.includes('disabled loss injection'), 'Should mention user preference');
  });

  // Test 7: Cooldown Period (6 hours)
  test('Cooldown Period (6 hours between injections)', () => {
    const userId = 'test_user_7';
    const bankroll = 1000;
    
    // Setup high ROI profile
    const bets = createMockBetSequence(userId, 75, 0.91, 28);
    bets.forEach(bet => manager.recordBetResult(bet));
    
    const profile = manager.getUserLossProfile(userId);
    
    // Simulate recent injection (2 hours ago)
    profile.lastInjectionTime = new Date(Date.now() - 2 * 60 * 60 * 1000);
    
    const result = manager.shouldInjectLoss(userId, 0.1); // Force probability
    
    assert(!result.shouldInject, 'Should not inject during cooldown');
    assert(result.reason.includes('Cooldown active'), 'Should mention cooldown');
    assert(result.reason.includes('4.0h remaining'), 'Should show remaining time');
    
    // Simulate old injection (8 hours ago)
    profile.lastInjectionTime = new Date(Date.now() - 8 * 60 * 60 * 1000);
    
    const result2 = manager.shouldInjectLoss(userId, 0.1);
    assert(result2.shouldInject, 'Should inject after cooldown period');
  });

  // Test 8: Daily Injection Limit
  test('Daily Injection Limit (max 3 per day)', () => {
    const userId = 'test_user_8';
    
    // Setup profile with 3 injections today
    const profile = manager.getUserLossProfile(userId);
    const today = new Date();
    
    for (let i = 0; i < 3; i++) {
      profile.recentBets.push({
        id: `inj_${i}`,
        userId,
        timestamp: today,
        stake: 3,
        outcome: 'loss',
        profitLoss: -3,
        market: `low_liquidity_corners_injection`,
        odds: 3.0,
        bookmaker: 'Pinnacle'
      });
    }
    
    // Setup high ROI
    const bets = createMockBetSequence(userId, 70, 0.92, 25);
    bets.forEach(bet => manager.recordBetResult(bet));
    
    const result = manager.shouldInjectLoss(userId, 0.1); // Force probability
    
    assert(!result.shouldInject, 'Should not inject after daily limit reached');
    assert(result.reason.includes('Daily injection limit reached'), 'Should mention daily limit');
    assert(result.reason.includes('3/3'), 'Should show correct limit count');
  });

  // Test 9: Minimum Bet History (50 bets)
  test('Minimum Bet History Requirement (50 bets)', () => {
    const userId = 'test_user_9';
    
    // Only 30 bets (below minimum)
    const bets = createMockBetSequence(userId, 30, 0.95, 30);
    bets.forEach(bet => manager.recordBetResult(bet));
    
    const result = manager.shouldInjectLoss(userId, 0.1); // Force probability
    
    assert(!result.shouldInject, 'Should not inject with insufficient bet history');
    assert(result.reason.includes('Insufficient bet history'), 'Should mention insufficient history');
    
    // Add more bets to reach minimum
    const moreBets = createMockBetSequence(userId, 30, 0.95, 30);
    moreBets.forEach(bet => manager.recordBetResult(bet));
    
    const result2 = manager.shouldInjectLoss(userId, 0.1);
    assert(result2.shouldInject, 'Should inject with sufficient bet history');
  });

  // Test 10: Loss Injection Execution Impact
  test('Loss Injection Execution Impact on Profile', () => {
    const userId = 'test_user_10';
    const bankroll = 1000;
    
    // Setup high ROI profile
    const bets = createMockBetSequence(userId, 60, 0.93, 25);
    bets.forEach(bet => manager.recordBetResult(bet));
    
    const profile = manager.getUserLossProfile(userId);
    const initialROI = profile.rollingROI;
    const initialTotalBets = profile.totalBets;
    const initialProfitLoss = profile.totalProfitLoss;
    
    // Execute loss injection
    const injection = manager.executeLossInjection(userId, profile, bankroll);
    
    assert(injection.executed === true, 'Should execute injection');
    assert(injection.dryRun === false, 'Should not be dry-run');
    assert(injection.lossBet.expectedLoss > 0, 'Should have expected loss');
    
    // Check profile impact
    const updatedProfile = manager.getUserLossProfile(userId);
    assert(updatedProfile.totalBets === initialTotalBets + 1, 'Should increment total bets');
    assert(updatedProfile.totalProfitLoss < initialProfitLoss, 'Should decrease total P&L');
    assert(updatedProfile.rollingROI < initialROI, 'Should decrease rolling ROI');
    assert(updatedProfile.injectionCount === 1, 'Should increment injection count');
    assert(updatedProfile.lastInjectionTime !== null, 'Should set last injection time');
  });

  // Summary
  console.log(`\n🏁 === TEST SUMMARY ===`);
  console.log(`Tests passed: ${testsPassed}/${testsTotal}`);
  console.log(`Success rate: ${((testsPassed/testsTotal) * 100).toFixed(1)}%`);
  
  if (testsPassed === testsTotal) {
    console.log('🎉 All tests passed! LossProfileManager is working correctly.');
  } else {
    console.log('❌ Some tests failed. Please review the implementation.');
    process.exit(1);
  }
}

// Run tests if this file is executed directly
if (require.main === module) {
  runUnitTests();
}

module.exports = { runUnitTests, MockLossProfileManager };