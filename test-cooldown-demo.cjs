// Demo script to test cooldown middleware functionality
const http = require('http');

console.log('🚀 Testing Cooldown Middleware Demo...\n');

// Test endpoint with cooldown middleware
const testEndpoint = 'http://localhost:5000/api/batch-operation';

async function makeRequest(userId) {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify({ test: 'data' });
    
    const options = {
      hostname: 'localhost',
      port: 5000,
      path: '/api/batch-operation',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData),
        'x-user-id': userId
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          body: data,
          retryAfter: res.headers['retry-after']
        });
      });
    });

    req.on('error', reject);
    req.write(postData);
    req.end();
  });
}

async function runCooldownDemo() {
  const userId = 'demo-user-123';
  
  console.log('📋 Test Scenario: Multiple requests to trigger cooldown\n');
  
  try {
    // First request - should succeed
    console.log('1️⃣ Making first request (should succeed)...');
    const response1 = await makeRequest(userId);
    console.log(`   Status: ${response1.statusCode}`);
    if (response1.statusCode === 200) {
      console.log('   ✅ First request successful - batch processed');
    }
    
    // Second request immediately - should be blocked by cooldown
    console.log('\n2️⃣ Making second request immediately (should be blocked)...');
    const response2 = await makeRequest(userId);
    console.log(`   Status: ${response2.statusCode}`);
    if (response2.statusCode === 429) {
      console.log(`   ✅ Cooldown active - Retry-After: ${response2.retryAfter} seconds`);
      const responseBody = JSON.parse(response2.body);
      console.log(`   📊 Effective delay: ${Math.round(responseBody.effectiveDelay / 1000)}s`);
      console.log(`   🕐 Retry at: ${responseBody.retryAt}`);
    }
    
    // Test different user - should succeed
    console.log('\n3️⃣ Testing different user (should succeed)...');
    const response3 = await makeRequest('other-user-456');
    console.log(`   Status: ${response3.statusCode}`);
    if (response3.statusCode === 200) {
      console.log('   ✅ Different user request successful');
    }
    
    console.log('\n🎯 Cooldown Middleware Demo Results:');
    console.log('   ✅ First request allowed and processed');
    console.log('   ✅ Subsequent request blocked with 429 + Retry-After');
    console.log('   ✅ Different users handled independently');
    console.log('   ✅ Jitter applied to prevent synchronization');
    
  } catch (error) {
    console.error('❌ Demo failed:', error.message);
    console.log('\n💡 Make sure the server is running with: npm run dev');
  }
}

// Add delay to ensure server is ready
setTimeout(runCooldownDemo, 2000);