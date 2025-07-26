import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate, Trend, Counter } from 'k6/metrics';

// Custom metrics
const errorRate = new Rate('error_rate');
const responseTime = new Trend('response_time');
const requestCount = new Counter('request_count');

// Test configuration
export const options = {
  scenarios: {
    // Scenario 1: SureBets API Load Test - Target 10,000 RPS
    surebets_load_test: {
      executor: 'constant-arrival-rate',
      rate: 10000, // 10,000 requests per second
      timeUnit: '1s',
      duration: '5m',
      preAllocatedVUs: 1000,
      maxVUs: 2000,
      exec: 'testSureBetsAPI',
      tags: { test_type: 'load_test', endpoint: 'surebets' },
    },
    
    // Scenario 2: Mixed API Endpoints - Realistic User Load
    mixed_endpoints: {
      executor: 'ramping-vus',
      startVUs: 100,
      stages: [
        { duration: '2m', target: 500 },  // Ramp up
        { duration: '5m', target: 1000 }, // Stay at 1000 users
        { duration: '2m', target: 2000 }, // Peak load
        { duration: '3m', target: 2000 }, // Sustain peak
        { duration: '2m', target: 0 },    // Ramp down
      ],
      exec: 'testMixedEndpoints',
      tags: { test_type: 'stress_test', endpoint: 'mixed' },
    },

    // Scenario 3: Authentication Flow Test
    auth_flow_test: {
      executor: 'constant-vus',
      vus: 200,
      duration: '3m',
      exec: 'testAuthFlow',
      tags: { test_type: 'functional_test', endpoint: 'auth' },
    },

    // Scenario 4: WebSocket Connection Test
    websocket_test: {
      executor: 'constant-vus',
      vus: 500,
      duration: '2m',
      exec: 'testWebSocketConnections',
      tags: { test_type: 'websocket_test', endpoint: 'ws' },
    }
  },
  
  thresholds: {
    // Primary performance targets
    'http_req_duration{endpoint:surebets}': ['p(95)<200'], // 95th percentile < 200ms for SureBets
    'http_req_duration{endpoint:mixed}': ['p(95)<500'],    // 95th percentile < 500ms for mixed
    'http_req_failed{endpoint:surebets}': ['rate<0.01'],   // Error rate < 1%
    'http_req_failed{endpoint:mixed}': ['rate<0.05'],      // Error rate < 5%
    
    // General thresholds
    http_req_duration: ['p(90)<1000', 'p(95)<2000'],
    http_req_failed: ['rate<0.1'], // Error rate < 10%
    error_rate: ['rate<0.05'],
    
    // Custom metrics thresholds
    response_time: ['p(95)<200'],
    request_count: ['count>100000'], // Minimum 100k requests total
  },
};

// Test data and configuration
const BASE_URL = __ENV.BASE_URL || 'http://localhost:5000';
const API_KEY = __ENV.API_KEY || 'test-api-key';

const TEST_USERS = [
  { email: 'loadtest1@arbiboard.com', password: 'LoadTest123!' },
  { email: 'loadtest2@arbiboard.com', password: 'LoadTest123!' },
  { email: 'loadtest3@arbiboard.com', password: 'LoadTest123!' },
];

// Helper function to get random test user
function getRandomUser() {
  return TEST_USERS[Math.floor(Math.random() * TEST_USERS.length)];
}

// Helper function to authenticate and get token
function authenticate() {
  const user = getRandomUser();
  const loginPayload = {
    email: user.email,
    password: user.password,
  };
  
  const response = http.post(`${BASE_URL}/api/auth/signin`, JSON.stringify(loginPayload), {
    headers: {
      'Content-Type': 'application/json',
    },
  });
  
  if (response.status === 200) {
    const cookies = response.cookies;
    return cookies.session ? cookies.session[0].value : null;
  }
  return null;
}

// Test 1: SureBets API High-Performance Load Test
export function testSureBetsAPI() {
  const startTime = Date.now();
  
  // Test /api/surebets endpoint
  const response = http.get(`${BASE_URL}/api/surebets`, {
    headers: {
      'X-API-Key': API_KEY,
    },
    tags: { endpoint: 'surebets' },
  });
  
  const duration = Date.now() - startTime;
  responseTime.add(duration);
  requestCount.add(1);
  
  // Performance checks
  const success = check(response, {
    'Status is 200': (r) => r.status === 200,
    'Response time < 200ms': (r) => r.timings.duration < 200,
    'Response has data': (r) => {
      try {
        const data = JSON.parse(r.body);
        return Array.isArray(data) && data.length > 0;
      } catch (e) {
        return false;
      }
    },
    'Content-Type is JSON': (r) => r.headers['Content-Type'] && r.headers['Content-Type'].includes('application/json'),
  });
  
  if (!success) {
    errorRate.add(1);
  }
  
  // Brief pause to simulate realistic usage
  sleep(0.1);
}

// Test 2: Mixed Endpoints - Realistic User Simulation
export function testMixedEndpoints() {
  const sessionToken = authenticate();
  
  if (!sessionToken) {
    errorRate.add(1);
    return;
  }
  
  const headers = {
    'Cookie': `session=${sessionToken}`,
    'Content-Type': 'application/json',
    'X-API-Key': API_KEY,
  };
  
  // Test sequence simulating real user behavior
  const testSequence = [
    // 1. Get SureBets
    () => {
      const response = http.get(`${BASE_URL}/api/surebets`, { headers, tags: { endpoint: 'mixed' } });
      return check(response, {
        'SureBets API works': (r) => r.status === 200,
        'Has surebet data': (r) => {
          try {
            const data = JSON.parse(r.body);
            return Array.isArray(data);
          } catch (e) {
            return false;
          }
        },
      });
    },
    
    // 2. Place a bet
    () => {
      const betPayload = {
        bookmaker: 'Bet365',
        selection: 'Manchester United',
        stake: 100,
        odds: 2.5,
      };
      const response = http.post(`${BASE_URL}/api/place_bet`, JSON.stringify(betPayload), { headers, tags: { endpoint: 'mixed' } });
      return check(response, {
        'Place bet works': (r) => r.status === 200,
        'Bet confirmed': (r) => {
          try {
            const data = JSON.parse(r.body);
            return data.success === true;
          } catch (e) {
            return false;
          }
        },
      });
    },
    
    // 3. Get notifications
    () => {
      const response = http.get(`${BASE_URL}/api/notifications`, { headers, tags: { endpoint: 'mixed' } });
      return check(response, {
        'Notifications API works': (r) => r.status === 200,
      });
    },
    
    // 4. Check account status
    () => {
      const response = http.get(`${BASE_URL}/api/account_status`, { headers, tags: { endpoint: 'mixed' } });
      return check(response, {
        'Account status works': (r) => r.status === 200,
      });
    },
  ];
  
  // Execute random subset of tests
  const numTests = Math.floor(Math.random() * testSequence.length) + 1;
  const selectedTests = testSequence.sort(() => 0.5 - Math.random()).slice(0, numTests);
  
  let allPassed = true;
  selectedTests.forEach((test, index) => {
    if (!test()) {
      allPassed = false;
    }
    // Small delay between requests
    if (index < selectedTests.length - 1) {
      sleep(0.2);
    }
  });
  
  if (!allPassed) {
    errorRate.add(1);
  }
  
  // Simulate user think time
  sleep(Math.random() * 2 + 1);
}

// Test 3: Authentication Flow
export function testAuthFlow() {
  const user = getRandomUser();
  
  // Test signup
  const signupPayload = {
    email: `test_${Date.now()}_${Math.random()}@arbiboard.com`,
    password: 'TestPassword123!',
    username: `testuser_${Date.now()}`,
  };
  
  const signupResponse = http.post(`${BASE_URL}/api/auth/signup`, JSON.stringify(signupPayload), {
    headers: { 'Content-Type': 'application/json' },
    tags: { endpoint: 'auth' },
  });
  
  const signupSuccess = check(signupResponse, {
    'Signup status is 200 or 409': (r) => r.status === 200 || r.status === 409, // 409 for existing user
  });
  
  // Test login
  const loginPayload = {
    email: user.email,
    password: user.password,
  };
  
  const loginResponse = http.post(`${BASE_URL}/api/auth/signin`, JSON.stringify(loginPayload), {
    headers: { 'Content-Type': 'application/json' },
    tags: { endpoint: 'auth' },
  });
  
  const loginSuccess = check(loginResponse, {
    'Login status is 200': (r) => r.status === 200,
    'Login returns session': (r) => r.cookies.session && r.cookies.session.length > 0,
  });
  
  if (!signupSuccess || !loginSuccess) {
    errorRate.add(1);
  }
  
  sleep(1);
}

// Test 4: WebSocket Connection Test
export function testWebSocketConnections() {
  // Simulate WebSocket connection test via HTTP upgrade
  const response = http.get(`${BASE_URL}/ws/scanner`, {
    headers: {
      'Connection': 'Upgrade',
      'Upgrade': 'websocket',
      'Sec-WebSocket-Key': 'dGhlIHNhbXBsZSBub25jZQ==',
      'Sec-WebSocket-Version': '13',
    },
    tags: { endpoint: 'websocket' },
  });
  
  const wsSuccess = check(response, {
    'WebSocket upgrade attempt': (r) => r.status === 101 || r.status === 200,
  });
  
  if (!wsSuccess) {
    errorRate.add(1);
  }
  
  sleep(2);
}

// Setup function - runs once per VU
export function setup() {
  console.log('🚀 Starting ArbiBoard Load Test');
  console.log(`📊 Target: 10,000 RPS on /api/surebets`);
  console.log(`🎯 Success criteria: p95 < 200ms, error rate < 1%`);
  console.log(`🌐 Base URL: ${BASE_URL}`);
  
  // Health check before starting
  const healthResponse = http.get(`${BASE_URL}/api/health`);
  if (healthResponse.status !== 200) {
    throw new Error(`Health check failed: ${healthResponse.status}`);
  }
  
  return { startTime: Date.now() };
}

// Teardown function - runs once after all VUs finish
export function teardown(data) {
  const duration = (Date.now() - data.startTime) / 1000;
  console.log(`✅ Load test completed in ${duration.toFixed(2)} seconds`);
  console.log('📈 Check results above for performance metrics');
  console.log('🎯 Key metrics to verify:');
  console.log('   - p(95) response time for /api/surebets < 200ms');
  console.log('   - Error rate < 1%');
  console.log('   - Total requests > 100,000');
}

export default function() {
  // Default test function - can be used for basic load testing
  testSureBetsAPI();
}