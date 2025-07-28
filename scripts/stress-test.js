import autocannon from 'autocannon';
import { promises as fs } from 'fs';
import path from 'path';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);

// Mock authentication tokens for different user tiers
const AUTH_TOKENS = {
  admin: 'admin-mock-token',
  tier1: 'tier1-mock-token', 
  tier2: 'tier2-mock-token',
  tier3: 'tier3-mock-token'
};

const BASE_URL = 'http://localhost:5000';

// Stress test scenarios
const SCENARIOS = [
  {
    name: 'Auth Endpoint - Admin',
    url: `${BASE_URL}/api/auth/user`,
    headers: { Authorization: `Bearer ${AUTH_TOKENS.admin}` },
    connections: 10,
    duration: 30
  },
  {
    name: 'Health Check',
    url: `${BASE_URL}/api/health`,
    connections: 20,
    duration: 30
  },
  {
    name: 'Bookmakers Endpoint',
    url: `${BASE_URL}/api/bookmakers`,
    headers: { Authorization: `Bearer ${AUTH_TOKENS.admin}` },
    connections: 15,
    duration: 30
  },
  {
    name: 'Opportunities Endpoint',
    url: `${BASE_URL}/api/opportunities`,
    headers: { Authorization: `Bearer ${AUTH_TOKENS.tier3}` },
    connections: 12,
    duration: 30
  }
];

async function runStressTest(scenario) {
  console.log(`🔥 Running stress test: ${scenario.name}`);
  
  return new Promise((resolve, reject) => {
    const instance = autocannon({
      url: scenario.url,
      connections: scenario.connections,
      duration: scenario.duration,
      headers: scenario.headers || {},
      timeout: 10000
    }, (err, result) => {
      if (err) {
        reject(err);
      } else {
        resolve({
          scenario: scenario.name,
          url: scenario.url,
          duration: result.duration,
          requests: result.requests,
          throughput: result.throughput,
          latency: result.latency,
          errors: result.errors,
          non2xx: result.non2xx,
          timeouts: result.timeouts,
          timestamp: new Date().toISOString()
        });
      }
    });

    instance.on('response', (client, statusCode, resBytes, responseTime) => {
      if (statusCode >= 400) {
        console.log(`❌ Error response: ${statusCode} in ${responseTime}ms`);
      }
    });
  });
}

async function main() {
  console.log('🚀 Starting comprehensive stress test suite...');
  const results = [];
  const errors = [];

  for (const scenario of SCENARIOS) {
    try {
      const result = await runStressTest(scenario);
      results.push(result);
      console.log(`✅ ${scenario.name}: ${result.requests.total} requests in ${result.duration}s`);
    } catch (error) {
      console.error(`❌ ${scenario.name} failed:`, error.message);
      errors.push({
        scenario: scenario.name,
        error: error.message,
        timestamp: new Date().toISOString()
      });
    }
  }

  const debugResults = {
    summary: {
      totalScenarios: SCENARIOS.length,
      successfulScenarios: results.length,
      failedScenarios: errors.length,
      testDuration: new Date().toISOString()
    },
    results,
    errors
  };

  await fs.writeFile(
    path.join(process.cwd(), 'debug-results.json'),
    JSON.stringify(debugResults, null, 2)
  );

  console.log('📊 Stress test results saved to debug-results.json');
  console.log(`✅ ${results.length}/${SCENARIOS.length} scenarios completed successfully`);
}

// Auto-run if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(console.error);
}