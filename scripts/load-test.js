import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate } from 'k6/metrics';

// Custom metrics
const errorRate = new Rate('errors');

// Test configuration
export const options = {
  stages: [
    { duration: '30s', target: 100 },   // Ramp up to 100 users
    { duration: '1m', target: 500 },    // Stay at 500 users
    { duration: '2m', target: 1000 },   // Ramp up to 1000 users
    { duration: '5m', target: 1000 },   // Stay at 1000 users (peak load)
    { duration: '2m', target: 500 },    // Ramp down to 500 users
    { duration: '30s', target: 0 },     // Ramp down to 0 users
  ],
  thresholds: {
    http_req_duration: ['p(95)<200'], // 95% of requests must complete below 200ms
    http_req_failed: ['rate<0.01'],   // Error rate must be below 1%
    errors: ['rate<0.01'],
  },
};

// Base URL
const BASE_URL = __ENV.BASE_URL || 'http://localhost:5000';

// Test data
const testApiKey = __ENV.API_KEY || 'test-api-key';
const testCredentials = {
  username: 'loadtest@example.com',
  password: 'testpassword123',
};

// Authentication token storage
let authToken = '';

export function setup() {
  // Authenticate once for all virtual users
  const loginResponse = http.post(`${BASE_URL}/api/auth/login`, {
    email: testCredentials.username,
    password: testCredentials.password,
  });
  
  if (loginResponse.status === 200) {
    const body = JSON.parse(loginResponse.body);
    authToken = body.token;
  }
  
  return { authToken };
}

export default function(data) {
  const params = {
    headers: {
      'Authorization': `Bearer ${data.authToken || testApiKey}`,
      'Content-Type': 'application/json',
    },
    timeout: '30s',
  };

  // Test scenarios with different weights
  const scenario = Math.random();
  
  if (scenario < 0.4) {
    // 40% - Main surebet endpoint (most critical)
    testSurebetsEndpoint(params);
  } else if (scenario < 0.6) {
    // 20% - Dashboard metrics
    testDashboardMetrics(params);
  } else if (scenario < 0.75) {
    // 15% - Live statistics
    testLiveStatistics(params);
  } else if (scenario < 0.85) {
    // 10% - Bookmaker data
    testBookmakerData(params);
  } else if (scenario < 0.95) {
    // 10% - ML predictions
    testMLPredictions(params);
  } else {
    // 5% - Heavy operations (Dutch matcher)
    testDutchMatcher(params);
  }

  // Think time between requests
  sleep(1);
}

function testSurebetsEndpoint(params) {
  const variations = [
    '/api/get_surebets',
    '/api/get_surebets?sport=football',
    '/api/get_surebets?country=GB&minROI=2',
    '/api/get_surebets?sport=basketball&limit=20',
    '/api/get_surebets?region=EU&page=2',
  ];
  
  const endpoint = variations[Math.floor(Math.random() * variations.length)];
  const response = http.get(`${BASE_URL}${endpoint}`, params);
  
  const success = check(response, {
    'surebet status is 200': (r) => r.status === 200,
    'surebet response time < 200ms': (r) => r.timings.duration < 200,
    'surebet has opportunities array': (r) => {
      try {
        const body = JSON.parse(r.body);
        return Array.isArray(body.opportunities);
      } catch {
        return false;
      }
    },
    'surebet has cache headers': (r) => r.headers['X-Cache-Status'] !== undefined,
  });
  
  errorRate.add(!success);
}

function testDashboardMetrics(params) {
  const endpoints = [
    '/api/dashboard/metrics',
    '/api/stats/live', 
    '/api/stats/prematch',
    '/api/opportunities?limit=10',
  ];
  
  const responses = http.batch(endpoints.map(endpoint => ({
    method: 'GET',
    url: `${BASE_URL}${endpoint}`,
    params,
  })));
  
  responses.forEach((response, index) => {
    const success = check(response, {
      [`dashboard ${endpoints[index]} status is 200`]: (r) => r.status === 200,
      [`dashboard ${endpoints[index]} response time < 500ms`]: (r) => r.timings.duration < 500,
    });
    
    errorRate.add(!success);
  });
}

function testLiveStatistics(params) {
  const response = http.get(`${BASE_URL}/api/stats/live`, params);
  
  const success = check(response, {
    'live stats status is 200': (r) => r.status === 200,
    'live stats response time < 100ms': (r) => r.timings.duration < 100,
    'live stats has required fields': (r) => {
      try {
        const body = JSON.parse(r.body);
        return body.total_opportunities !== undefined;
      } catch {
        return false;
      }
    },
  });
  
  errorRate.add(!success);
}

function testBookmakerData(params) {
  const variations = [
    '/api/bookmakers?limit=100',
    '/api/bookmakers?country=GB',
    '/api/bookmakers?search=bet365',
    '/api/bookmakers?status=online',
  ];
  
  const endpoint = variations[Math.floor(Math.random() * variations.length)];
  const response = http.get(`${BASE_URL}${endpoint}`, params);
  
  const success = check(response, {
    'bookmakers status is 200': (r) => r.status === 200,
    'bookmakers response time < 300ms': (r) => r.timings.duration < 300,
    'bookmakers has data array': (r) => {
      try {
        const body = JSON.parse(r.body);
        return Array.isArray(body.bookmakers);
      } catch {
        return false;
      }
    },
  });
  
  errorRate.add(!success);
}

function testMLPredictions(params) {
  const payload = {
    eventIds: [`event_${Math.floor(Math.random() * 100)}`],
    sport: 'football',
    market: 'match_winner',
  };
  
  const response = http.post(`${BASE_URL}/api/predict-probability`, JSON.stringify(payload), params);
  
  const success = check(response, {
    'ml prediction status is 200 or 202': (r) => r.status === 200 || r.status === 202,
    'ml prediction response time < 2s': (r) => r.timings.duration < 2000,
  });
  
  errorRate.add(!success);
}

function testDutchMatcher(params) {
  const payload = {
    bankroll: 1000,
    commission: 0.02,
    slippage: 0.005,
    riskLevel: 'balanced',
    selections: [
      { selection: 'home', odds: 2.1 },
      { selection: 'away', odds: 3.5 },
      { selection: 'draw', odds: 3.2 },
    ],
  };
  
  const response = http.post(`${BASE_URL}/api/matcher/calculate`, JSON.stringify(payload), params);
  
  const success = check(response, {
    'dutch matcher status is 200': (r) => r.status === 200,
    'dutch matcher response time < 1s': (r) => r.timings.duration < 1000,
    'dutch matcher has stakes': (r) => {
      try {
        const body = JSON.parse(r.body);
        return Array.isArray(body.stakes);
      } catch {
        return false;
      }
    },
  });
  
  errorRate.add(!success);
}

export function teardown(data) {
  // Cleanup operations
  console.log('Load test completed');
}

// Spike testing scenario
export const spikeOptions = {
  executor: 'ramping-arrival-rate',
  startRate: 10,
  timeUnit: '1s',
  preAllocatedVUs: 50,
  maxVUs: 1000,
  stages: [
    { target: 10, duration: '1m' },      // Normal load
    { target: 50, duration: '30s' },     // Ramp up
    { target: 1000, duration: '10s' },   // Spike!
    { target: 50, duration: '30s' },     // Scale down
    { target: 10, duration: '1m' },      // Return to normal
  ],
};

// Stress testing scenario
export const stressOptions = {
  executor: 'ramping-vus',
  startVUs: 0,
  stages: [
    { duration: '5m', target: 100 },
    { duration: '10m', target: 200 },
    { duration: '5m', target: 300 },
    { duration: '10m', target: 400 },
    { duration: '5m', target: 500 },
    { duration: '10m', target: 600 },
    { duration: '5m', target: 0 },
  ],
};