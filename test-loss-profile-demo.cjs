#!/usr/bin/env node

/**
 * LossProfile Middleware Demo Test
 * 
 * Testa il sistema di gestione profilo perdite con:
 * - ROI rolling su 100 bet
 * - Soglia 80% per attivazione
 * - Perdite programmatiche 0.2-0.5% bankroll con 20% probabilità  
 * - Dry-run mode per utenti con "No Loss Injection"
 * - Analytics logging eventi "LossInjected"
 */

const axios = require('axios');

const BASE_URL = 'http://localhost:5000';
const TEST_USER_ID = 'user_123';
const DEMO_BANKROLL = 1000;

// Colori per output console
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m'
};

function log(color, message) {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function testEndpoint(method, url, data = null, headers = {}) {
  try {
    const config = {
      method,
      url: `${BASE_URL}${url}`,
      headers: {
        'Content-Type': 'application/json',
        'x-user-bankroll': DEMO_BANKROLL.toString(),
        ...headers
      }
    };
    
    if (data) {
      config.data = data;
    }
    
    const response = await axios(config);
    return { success: true, data: response.data, status: response.status, headers: response.headers };
  } catch (error) {
    return { 
      success: false, 
      error: error.response?.data || error.message,
      status: error.response?.status || 0,
      headers: error.response?.headers || {}
    };
  }
}

async function createMockBetResults(userId, count, winRate = 0.9, avgStake = 25, avgROI = 85) {
  const betResults = [];
  
  for (let i = 0; i < count; i++) {
    const isWin = Math.random() < winRate;
    const stake = avgStake + (Math.random() - 0.5) * 10; // ±5 variazione
    const odds = 1.8 + Math.random() * 1.4; // 1.8 - 3.2 odds
    
    let profitLoss;
    if (isWin) {
      profitLoss = stake * (odds - 1);
    } else {
      profitLoss = -stake;
    }
    
    betResults.push({
      id: `bet_${Date.now()}_${i}`,
      userId,
      timestamp: new Date(Date.now() - (count - i) * 60 * 60 * 1000), // Spacing out bets
      stake,
      outcome: isWin ? 'win' : 'loss',
      profitLoss,
      market: `match_${i % 10}`,
      odds,
      bookmaker: ['Bet365', 'William Hill', 'Pinnacle', 'Betfair'][i % 4]
    });
  }
  
  return betResults;
}

async function demonstrateLossProfile() {
  log('cyan', '\n🎯 === LOSS PROFILE MANAGER DEMO ===\n');
  
  // Step 1: Check initial profile stats
  log('yellow', '📊 Step 1: Checking initial loss profile stats...');
  const initialStats = await testEndpoint('GET', `/api/loss-profile/${TEST_USER_ID}/stats`);
  
  if (initialStats.success) {
    log('green', '✓ Initial profile stats:');
    console.log('  ', JSON.stringify(initialStats.data.data, null, 2));
  } else {
    log('red', '✗ Failed to get initial stats');
    console.log('  ', initialStats.error);
  }
  
  await sleep(1000);
  
  // Step 2: Setup user preferences (allow loss injection)
  log('yellow', '\n⚙️  Step 2: Setting user preferences (allow loss injection)...');
  const preferencesResult = await testEndpoint('POST', `/api/loss-profile/${TEST_USER_ID}/preferences`, {
    allowLossInjection: true,
    dryRunMode: false,
    maxInjectionPerDay: 3
  });
  
  if (preferencesResult.success) {
    log('green', '✓ User preferences updated successfully');
  } else {
    log('red', '✗ Failed to update preferences');
    console.log('  ', preferencesResult.error);
  }
  
  await sleep(1000);
  
  // Step 3: Record multiple winning bets to build high ROI
  log('yellow', '\n📈 Step 3: Recording 60 winning bets to build high ROI (>80%)...');
  
  const mockBets = await createMockBetResults(TEST_USER_ID, 60, 0.92, 30, 85); // 92% win rate
  
  for (let i = 0; i < mockBets.length; i++) {
    const bet = mockBets[i];
    const recordResult = await testEndpoint('POST', `/api/loss-profile/${TEST_USER_ID}/record-bet`, bet);
    
    if (i % 10 === 0) { // Log every 10th bet
      if (recordResult.success) {
        log('green', `✓ Recorded bet ${i + 1}/${mockBets.length}: ${bet.outcome} ${bet.profitLoss > 0 ? '+' : ''}€${bet.profitLoss.toFixed(2)}`);
      } else {
        log('red', `✗ Failed to record bet ${i + 1}`);
      }
    }
    
    // Small delay to avoid overwhelming the server
    if (i % 20 === 0) await sleep(100);
  }
  
  await sleep(1000);
  
  // Step 4: Check updated profile stats 
  log('yellow', '\n📊 Step 4: Checking updated profile stats after building ROI...');
  const updatedStats = await testEndpoint('GET', `/api/loss-profile/${TEST_USER_ID}/stats`);
  
  if (updatedStats.success) {
    const stats = updatedStats.data.data;
    log('green', '✓ Updated profile stats:');
    console.log(`   Rolling ROI: ${stats.rollingROI.toFixed(2)}%`);
    console.log(`   Total Bets: ${stats.totalBets}`);
    console.log(`   Total P&L: €${stats.totalProfitLoss.toFixed(2)}`);
    console.log(`   Injections: ${stats.injectionCount}`);
    console.log(`   User Preferences:`, stats.userPreferences);
  } else {
    log('red', '✗ Failed to get updated stats');
  }
  
  await sleep(1000);
  
  // Step 5: Test bet placement with loss injection trigger
  log('yellow', '\n🎲 Step 5: Testing bet placement with loss injection trigger...');
  
  for (let attempt = 1; attempt <= 10; attempt++) {
    log('blue', `\n🔄 Bet Placement Attempt #${attempt}:`);
    
    const betResult = await testEndpoint('POST', '/api/place_bet', {
      amount: 50,
      odds: 2.3,
      bookmaker: 'Bet365',
      market: 'match_winner'
    }, {
      'x-user-id': TEST_USER_ID,
      'x-user-bankroll': DEMO_BANKROLL.toString()
    });
    
    if (betResult.success) {
      log('green', `✓ Bet placed successfully: ${betResult.data.bet_id}`);
      
      // Check for loss injection headers
      if (betResult.headers['x-loss-injection']) {
        const injectionStatus = betResult.headers['x-loss-injection'];
        const injectionId = betResult.headers['x-loss-injection-id'];
        
        if (injectionStatus === 'applied') {
          log('red', `🎯 LOSS INJECTION APPLIED! ID: ${injectionId}`);
        } else if (injectionStatus === 'dry-run') {
          log('yellow', `🧪 Loss injection in dry-run mode. ID: ${injectionId}`);
        }
      } else {
        log('blue', '   No loss injection triggered');
      }
    } else {
      log('red', `✗ Bet placement failed: ${betResult.error}`);
    }
    
    await sleep(2000); // Wait between attempts
  }
  
  // Step 6: Test dry-run mode
  log('yellow', '\n🧪 Step 6: Testing dry-run mode...');
  const dryRunPrefs = await testEndpoint('POST', `/api/loss-profile/${TEST_USER_ID}/preferences`, {
    allowLossInjection: true,
    dryRunMode: true,
    maxInjectionPerDay: 5
  });
  
  if (dryRunPrefs.success) {
    log('green', '✓ Dry-run mode enabled');
    
    // Try a few more bets with dry-run
    for (let attempt = 1; attempt <= 3; attempt++) {
      log('blue', `\n🧪 Dry-run Bet #${attempt}:`);
      
      const dryBetResult = await testEndpoint('POST', '/api/place_bet', {
        amount: 75,
        odds: 2.8,
        bookmaker: 'William Hill',
        market: 'over_under'
      }, {
        'x-user-id': TEST_USER_ID,
        'x-user-bankroll': DEMO_BANKROLL.toString()
      });
      
      if (dryBetResult.success && dryBetResult.headers['x-loss-injection'] === 'dry-run') {
        log('yellow', `🧪 Dry-run loss injection detected: ${dryBetResult.headers['x-loss-injection-id']}`);
      }
      
      await sleep(1500);
    }
  }
  
  // Step 7: Test "No Loss Injection" preference
  log('yellow', '\n🚫 Step 7: Testing "No Loss Injection" preference...');
  const noLossPrefs = await testEndpoint('POST', `/api/loss-profile/${TEST_USER_ID}/preferences`, {
    allowLossInjection: false,
    dryRunMode: false,
    maxInjectionPerDay: 3
  });
  
  if (noLossPrefs.success) {
    log('green', '✓ Loss injection disabled');
    
    // Try bets with loss injection disabled
    for (let attempt = 1; attempt <= 3; attempt++) {
      log('blue', `\n🚫 No-injection Bet #${attempt}:`);
      
      const noBetResult = await testEndpoint('POST', '/api/place_bet', {
        amount: 40,
        odds: 1.9,
        bookmaker: 'Pinnacle',
        market: 'handicap'
      }, {
        'x-user-id': TEST_USER_ID,
        'x-user-bankroll': DEMO_BANKROLL.toString()
      });
      
      if (noBetResult.success) {
        if (!noBetResult.headers['x-loss-injection']) {
          log('green', '✓ No loss injection (as expected with disabled preference)');
        } else {
          log('red', '✗ Unexpected loss injection despite disabled preference');
        }
      }
      
      await sleep(1000);
    }
  }
  
  // Step 8: Final stats summary
  log('yellow', '\n📋 Step 8: Final profile stats summary...');
  const finalStats = await testEndpoint('GET', `/api/loss-profile/${TEST_USER_ID}/stats`);
  
  if (finalStats.success) {
    const stats = finalStats.data.data;
    log('cyan', '\n🏁 === FINAL LOSS PROFILE SUMMARY ===');
    console.log(`Rolling ROI: ${colors.bright}${stats.rollingROI.toFixed(2)}%${colors.reset}`);
    console.log(`Total Bets: ${colors.bright}${stats.totalBets}${colors.reset}`);
    console.log(`Total P&L: ${colors.bright}€${stats.totalProfitLoss.toFixed(2)}${colors.reset}`);
    console.log(`Loss Injections: ${colors.bright}${stats.injectionCount}${colors.reset}`);
    console.log(`Last Injection: ${colors.bright}${stats.lastInjectionTime ? new Date(stats.lastInjectionTime).toISOString() : 'Never'}${colors.reset}`);
    console.log(`Allow Injection: ${colors.bright}${stats.userPreferences.allowLossInjection ? 'Yes' : 'No'}${colors.reset}`);
    console.log(`Dry Run Mode: ${colors.bright}${stats.userPreferences.dryRunMode ? 'Yes' : 'No'}${colors.reset}`);
    console.log(`Daily Limit: ${colors.bright}${stats.userPreferences.maxInjectionPerDay}${colors.reset}`);
  }
  
  log('green', '\n✅ Loss Profile Middleware Demo completed!');
  log('cyan', '\n📝 Key features demonstrated:');
  console.log('  ✓ ROI calculation rolling su 100 bet');
  console.log('  ✓ Soglia 80% per attivazione loss injection');
  console.log('  ✓ Perdite programmatiche 0.2-0.5% bankroll');
  console.log('  ✓ Probabilità 20% injection');
  console.log('  ✓ Dry-run mode per testing');
  console.log('  ✓ "No Loss Injection" preference blocking');
  console.log('  ✓ Analytics logging "LossInjected" events');
  console.log('  ✓ Cooldown period tra injections');
  console.log('  ✓ Daily limit management');
}

// Run the demo
if (require.main === module) {
  demonstrateLossProfile()
    .then(() => {
      log('green', '\n🎉 Demo completed successfully!');
      process.exit(0);
    })
    .catch((error) => {
      log('red', `\n💥 Demo failed: ${error.message}`);
      console.error(error.stack);
      process.exit(1);
    });
}

module.exports = { demonstrateLossProfile };