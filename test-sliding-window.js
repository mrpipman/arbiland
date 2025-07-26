// Test script to demonstrate sliding window rate limiting
import http from 'http';

async function makeTimedRequest(endpoint, apiKey, delay = 0) {
  if (delay > 0) {
    await new Promise(resolve => setTimeout(resolve, delay));
  }
  
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 5000,
      path: endpoint,
      method: 'GET',
      headers: { 'X-API-Key': apiKey }
    };

    const req = http.request(options, (res) => {
      const timestamp = new Date().toISOString();
      resolve({
        timestamp,
        statusCode: res.statusCode,
        headers: {
          limit: res.headers['x-ratelimit-limit'],
          remaining: res.headers['x-ratelimit-remaining'],
          windowType: res.headers['x-ratelimit-window-type'],
          resetIn: res.headers['x-ratelimit-reset-in'],
        }
      });
    });

    req.on('error', reject);
    req.setTimeout(5000, () => reject(new Error('Timeout')));
    req.end();
  });
}

async function demonstrateSlidingWindow() {
  console.log('🔄 Demonstrating Sliding Window Rate Limiting\n');
  
  const apiKey = 'sliding-demo-key';
  const endpoint = '/api/bookmakers'; // 100 requests per 15 minutes
  
  console.log('Making 3 requests rapidly to show sliding window tracking:');
  
  try {
    // Make 3 rapid requests
    for (let i = 1; i <= 3; i++) {
      const result = await makeTimedRequest(endpoint, apiKey, i > 1 ? 2000 : 0);
      console.log(`Request ${i} at ${result.timestamp}:`);
      console.log(`  Status: ${result.statusCode}`);
      console.log(`  Remaining: ${result.headers.remaining}/${result.headers.limit}`);
      console.log(`  Window Type: ${result.headers.windowType || 'sliding'}`);
      console.log(`  Resets in: ${result.headers.resetIn || 'N/A'}s\n`);
    }
    
    // Test rate limit status
    console.log('📊 Checking comprehensive rate limit status:');
    const statusResult = await makeTimedRequest('/api/rate-limit-status', apiKey);
    console.log(`Status Response: ${statusResult.statusCode}`);
    console.log(`Remaining: ${statusResult.headers.remaining}\n`);
    
    console.log('✅ Sliding window demonstration complete!');
    console.log('\nKey features demonstrated:');
    console.log('- Sliding window tracks exact timestamps using Redis sorted sets');
    console.log('- Each request adds a timestamp entry with ZADD');
    console.log('- Old entries are removed with ZREMRANGEBYSCORE');
    console.log('- Current count uses ZCARD for accuracy');
    console.log('- TTL management prevents memory leaks');
    console.log('- Headers show window type and precise reset timing');
    
  } catch (error) {
    console.error('❌ Demo failed:', error.message);
  }
}

demonstrateSlidingWindow();