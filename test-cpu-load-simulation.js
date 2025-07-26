// Test script to simulate CPU load and demonstrate dynamic rate limiting
import http from 'http';
import { Worker, isMainThread, parentPort, workerData } from 'worker_threads';

// CPU-intensive function to simulate load
function simulateCPULoad(duration = 2000) {
  if (isMainThread) {
    console.log(`🔥 Simulating CPU load for ${duration}ms...`);
    
    // Create multiple workers to consume CPU
    const numWorkers = require('os').cpus().length;
    const workers = [];
    
    for (let i = 0; i < numWorkers; i++) {
      const worker = new Worker(__filename, {
        workerData: { duration: duration / numWorkers }
      });
      workers.push(worker);
    }
    
    return new Promise((resolve) => {
      let completed = 0;
      workers.forEach(worker => {
        worker.on('message', () => {
          completed++;
          if (completed === numWorkers) {
            console.log('✅ CPU load simulation complete');
            resolve();
          }
        });
      });
    });
  } else {
    // Worker thread: consume CPU
    const start = Date.now();
    while (Date.now() - start < workerData.duration) {
      Math.random() * Math.random();
    }
    parentPort.postMessage('done');
  }
}

async function testRateLimit(label, expectReduced = false) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 5000,
      path: '/api/bookmakers',
      method: 'GET',
      headers: { 'X-API-Key': 'cpu-load-demo' }
    };

    const req = http.request(options, (res) => {
      resolve({
        label,
        limit: res.headers['x-ratelimit-limit'],
        baseLimit: res.headers['x-ratelimit-limit-base'],
        cpuUsage: res.headers['x-ratelimit-cpu-usage'],
        loadFactor: res.headers['x-ratelimit-load-factor'],
        status: res.headers['x-ratelimit-cpu-status'],
        expectReduced,
        isReduced: res.headers['x-ratelimit-limit'] < res.headers['x-ratelimit-limit-base']
      });
    });

    req.on('error', reject);
    req.setTimeout(5000, () => reject(new Error('Timeout')));
    req.end();
  });
}

async function demonstrateDynamicRateLimiting() {
  console.log('🎯 Dynamic Rate Limiting Demo - CPU Load Based Adjustment\n');
  
  try {
    // Test 1: Normal load
    console.log('📊 Phase 1: Testing under normal CPU load');
    const normalTest = await testRateLimit('Normal Load', false);
    console.log(`CPU Usage: ${normalTest.cpuUsage}%, Load Factor: ${normalTest.loadFactor}`);
    console.log(`Rate Limit: ${normalTest.limit}/${normalTest.baseLimit} (${normalTest.status})\n`);
    
    // Test 2: Simulate high CPU load (if we can run workers)
    if (isMainThread) {
      console.log('📊 Phase 2: Simulating high CPU load...');
      
      // Start CPU load simulation
      setTimeout(async () => {
        await simulateCPULoad(5000);
      }, 100);
      
      // Wait a bit for CPU to spike
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const highLoadTest = await testRateLimit('High Load', true);
      console.log(`CPU Usage: ${highLoadTest.cpuUsage}%, Load Factor: ${highLoadTest.loadFactor}`);
      console.log(`Rate Limit: ${highLoadTest.limit}/${highLoadTest.baseLimit} (${highLoadTest.status})`);
      console.log(`Limit Reduced: ${highLoadTest.isReduced ? '✅ Yes' : '❌ No'}\n`);
      
      // Wait for CPU to normalize
      console.log('📊 Phase 3: Waiting for CPU to normalize...');
      await new Promise(resolve => setTimeout(resolve, 8000));
      
      const normalizedTest = await testRateLimit('Normalized Load', false);
      console.log(`CPU Usage: ${normalizedTest.cpuUsage}%, Load Factor: ${normalizedTest.loadFactor}`);
      console.log(`Rate Limit: ${normalizedTest.limit}/${normalizedTest.baseLimit} (${normalizedTest.status})`);
      console.log(`Back to Normal: ${!normalizedTest.isReduced ? '✅ Yes' : '❌ No'}\n`);
    }
    
    console.log('✅ Dynamic Rate Limiting Demo Complete!\n');
    console.log('Key Features Demonstrated:');
    console.log('- Real-time CPU monitoring with os-utils');
    console.log('- Dynamic rate limit adjustment based on server load');
    console.log('- Gradual scaling between 30-70% CPU usage');
    console.log('- 50% reduction when CPU > 70%');
    console.log('- Restoration to default when CPU < 30%');
    console.log('- Enhanced headers showing CPU status and load factor');
    
  } catch (error) {
    console.error('❌ Demo failed:', error.message);
  }
}

if (isMainThread) {
  demonstrateDynamicRateLimiting();
}