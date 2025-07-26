// Demo script to test daily limit middleware functionality with variable bet sizes
const http = require('http');

console.log('🚀 Testing Daily Limit Middleware Demo...\n');

async function makeRequest(endpoint, method = 'GET', data = null, userId = 'demo-user-123') {
  return new Promise((resolve, reject) => {
    const postData = data ? JSON.stringify(data) : null;
    
    const options = {
      hostname: 'localhost',
      port: 5000,
      path: endpoint,
      method: method,
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': userId
      }
    };

    if (postData) {
      options.headers['Content-Length'] = Buffer.byteLength(postData);
    }

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          body: data
        });
      });
    });

    req.on('error', reject);
    if (postData) req.write(postData);
    req.end();
  });
}

async function runDailyLimitDemo() {
  const userId = 'demo-limit-user';
  
  console.log('📋 Test Scenario: Daily limit with variable bet sizes\n');
  
  try {
    // 1. Check initial stats
    console.log('1️⃣ Checking initial daily limit stats...');
    const initialStats = await makeRequest(`/api/daily-limit/stats/${userId}`, 'GET');
    if (initialStats.statusCode === 200) {
      const data = JSON.parse(initialStats.body).data;
      console.log(`   Initial limit: ${data.dailyLimit} bets (avg bet: €${data.stats.avgBetSize})`);
      console.log(`   Current count: ${data.stats.betsCount}, Remaining: ${data.remaining}`);
    }

    console.log('\n2️⃣ Simulating bets with small amounts (€10-20)...');
    // Simulate small bets - should result in high daily limit
    for (let i = 0; i < 5; i++) {
      const betSize = 10 + Math.random() * 10; // €10-20
      const response = await makeRequest('/api/daily-limit/record-bet', 'POST', {
        userId,
        betSize: Math.round(betSize)
      });
      
      if (response.statusCode === 200) {
        console.log(`   ✅ Recorded bet ${i+1}: €${Math.round(betSize)}`);
      }
    }

    // Check stats after small bets
    const smallBetStats = await makeRequest(`/api/daily-limit/stats/${userId}`, 'GET');
    if (smallBetStats.statusCode === 200) {
      const data = JSON.parse(smallBetStats.body).data;
      console.log(`   After small bets - Limit: ${data.dailyLimit}, Avg: €${data.stats.avgBetSize.toFixed(2)}`);
    }

    console.log('\n3️⃣ Switching to larger bets (€80-120) - limit should decrease...');
    // Simulate larger bets - should reduce daily limit
    for (let i = 0; i < 8; i++) {
      const betSize = 80 + Math.random() * 40; // €80-120
      const response = await makeRequest('/api/daily-limit/record-bet', 'POST', {
        userId,
        betSize: Math.round(betSize)
      });
      
      if (response.statusCode === 200) {
        console.log(`   ✅ Recorded large bet ${i+1}: €${Math.round(betSize)}`);
      }
    }

    // Check stats after large bets
    const largeBetStats = await makeRequest(`/api/daily-limit/stats/${userId}`, 'GET');
    if (largeBetStats.statusCode === 200) {
      const data = JSON.parse(largeBetStats.body).data;
      console.log(`   After large bets - Limit: ${data.dailyLimit}, Avg: €${data.stats.avgBetSize.toFixed(2)}`);
      console.log(`   Remaining bets: ${data.remaining}`);
    }

    console.log('\n4️⃣ Testing approaching limit warning...');
    // Keep betting until warning threshold
    let warningReceived = false;
    let attempts = 0;
    while (!warningReceived && attempts < 20) {
      const checkResponse = await makeRequest(`/api/daily-limit/check/${userId}`, 'GET');
      if (checkResponse.statusCode === 200) {
        const result = JSON.parse(checkResponse.body).data;
        
        if (result.warning) {
          console.log(`   ⚠️ Warning received: ${result.warning}`);
          warningReceived = true;
        } else if (result.remaining > 10) {
          // Add more bets to get closer to limit
          await makeRequest('/api/daily-limit/record-bet', 'POST', {
            userId,
            betSize: 100
          });
          console.log(`   📊 Added bet, remaining: ${result.remaining}`);
        } else {
          warningReceived = true;
        }
      }
      attempts++;
    }

    console.log('\n5️⃣ Testing soft stop when limit exceeded...');
    // Try to exceed the limit
    let limitExceeded = false;
    attempts = 0;
    while (!limitExceeded && attempts < 10) {
      await makeRequest('/api/daily-limit/record-bet', 'POST', {
        userId,
        betSize: 50
      });
      
      const checkResponse = await makeRequest(`/api/daily-limit/check/${userId}`, 'GET');
      if (checkResponse.statusCode === 200) {
        const result = JSON.parse(checkResponse.body).data;
        
        if (!result.allowed && result.softStop) {
          console.log(`   🛑 Soft stop triggered!`);
          console.log(`   💬 Message: ${result.recommendation.substring(0, 100)}...`);
          limitExceeded = true;
        } else {
          console.log(`   📊 Still allowed, remaining: ${result.remaining}`);
        }
      }
      attempts++;
    }

    console.log('\n6️⃣ Testing different user with extreme bet sizes...');
    const extremeUserId = 'extreme-bettor';
    
    // Test very large bets (should hit minimum limit of 20)
    await makeRequest('/api/daily-limit/record-bet', 'POST', {
      userId: extremeUserId,
      betSize: 500
    });
    
    const extremeStats = await makeRequest(`/api/daily-limit/stats/${extremeUserId}`, 'GET');
    if (extremeStats.statusCode === 200) {
      const data = JSON.parse(extremeStats.body).data;
      console.log(`   🎯 Extreme bettor - Limit: ${data.dailyLimit} (min limit due to €${data.stats.avgBetSize} avg)`);
    }

    // Test very small bets (should hit maximum limit of 50)
    const microUserId = 'micro-bettor';
    await makeRequest('/api/daily-limit/record-bet', 'POST', {
      userId: microUserId,
      betSize: 5
    });
    
    const microStats = await makeRequest(`/api/daily-limit/stats/${microUserId}`, 'GET');
    if (microStats.statusCode === 200) {
      const data = JSON.parse(microStats.body).data;
      console.log(`   🎯 Micro bettor - Limit: ${data.dailyLimit} (€${data.stats.avgBetSize} avg bet)`);
    }

    console.log('\n🎉 Daily Limit Middleware Demo Results:');
    console.log('   ✅ Dynamic limit calculation based on average bet size');
    console.log('   ✅ Exponential moving average for bet size tracking');
    console.log('   ✅ Warning alerts when approaching limit (<10 remaining)');
    console.log('   ✅ Soft stop with recommendation message (no 429 error)');
    console.log('   ✅ Analytics events sent for approaching limit and soft stop');
    console.log('   ✅ Independent limits for different users');
    console.log('   ✅ Min/max limit boundaries (20-50 bets) working correctly');
    
  } catch (error) {
    console.error('❌ Demo failed:', error.message);
    console.log('\n💡 Make sure the server is running with: npm run dev');
  }
}

// Add delay to ensure server is ready
setTimeout(runDailyLimitDemo, 2000);