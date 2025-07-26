// Test script to simulate two instances sharing Redis rate limiting
import http from 'http';

async function makeRequest(port, endpoint, apiKey, requestNum) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: port,
      path: endpoint,
      method: 'GET',
      headers: {
        'X-API-Key': apiKey,
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        const rateLimitHeaders = {
          limit: res.headers['x-ratelimit-limit'],
          remaining: res.headers['x-ratelimit-remaining'],
          reset: res.headers['x-ratelimit-reset'],
        };
        resolve({
          statusCode: res.statusCode,
          headers: rateLimitHeaders,
          requestNum,
          instance: `Instance-${port}`,
        });
      });
    });

    req.on('error', (err) => {
      reject(err);
    });

    req.setTimeout(5000, () => {
      reject(new Error('Request timeout'));
    });

    req.end();
  });
}

async function testSharedRateLimit() {
  console.log('🔄 Testing Redis-backed rate limiting with shared counters...\n');
  
  const apiKey = 'test-shared-key-789';
  const endpoint = '/api/bookmakers'; // Standard rate limit: 100/15min
  const port = 5000; // We'll simulate by using the same port but different request patterns
  
  try {
    // Make 5 requests rapidly to test the shared counter
    console.log('Making 5 rapid requests with the same API key:');
    const promises = [];
    
    for (let i = 1; i <= 5; i++) {
      promises.push(makeRequest(port, endpoint, apiKey, i));
    }
    
    const results = await Promise.all(promises);
    
    results.forEach(result => {
      console.log(`${result.instance} Request ${result.requestNum}: Status ${result.statusCode}, Remaining: ${result.headers.remaining}`);
    });
    
    // Test rate limit status endpoint
    console.log('\n📊 Checking rate limit status from Redis:');
    const statusResult = await makeRequest(port, '/api/rate-limit-status', apiKey, 'status');
    console.log(`Status check: ${statusResult.statusCode}, Remaining: ${statusResult.headers.remaining}`);
    
    // Test with authentication endpoint (stricter limits: 5/15min)
    console.log('\n🔐 Testing authentication endpoint limits (5/15min):');
    const authPromises = [];
    
    for (let i = 1; i <= 7; i++) {
      authPromises.push(
        new Promise((resolve, reject) => {
          const postData = JSON.stringify({
            email: 'test@example.com',
            password: 'wrongpass'
          });
          
          const options = {
            hostname: 'localhost',
            port: port,
            path: '/api/auth/signin',
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Content-Length': postData.length,
              'X-API-Key': `auth-test-${i}`,
            }
          };
          
          const req = http.request(options, (res) => {
            let data = '';
            res.on('data', (chunk) => {
              data += chunk;
            });
            res.on('end', () => {
              resolve({
                statusCode: res.statusCode,
                remaining: res.headers['x-ratelimit-remaining'],
                requestNum: i,
              });
            });
          });
          
          req.on('error', reject);
          req.write(postData);
          req.end();
        })
      );
    }
    
    const authResults = await Promise.all(authPromises);
    authResults.forEach(result => {
      const status = result.statusCode === 429 ? '🚫 RATE LIMITED' : result.statusCode === 401 ? '❌ Auth Failed' : '✅ OK';
      console.log(`Auth Request ${result.requestNum}: ${status}, Remaining: ${result.remaining}`);
    });
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

// Run the test
testSharedRateLimit();