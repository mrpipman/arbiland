import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate, Trend, Counter } from 'k6/metrics';

// Custom metrics
const errorRate = new Rate('error_rate');
const responseTime = new Trend('response_time');
const requestCount = new Counter('requests_count');

// Test configuration
export const options = {
  stages: [
    { duration: '2m', target: 10 }, // Ramp up
    { duration: '5m', target: 10 }, // Stay at 10 users
    { duration: '2m', target: 50 }, // Ramp up to 50 users
    { duration: '5m', target: 50 }, // Stay at 50 users
    { duration: '2m', target: 100 }, // Ramp up to 100 users
    { duration: '5m', target: 100 }, // Stay at 100 users
    { duration: '2m', target: 0 }, // Ramp down
  ],
  thresholds: {
    'http_req_duration': ['p(95)<500', 'p(99)<1000'], // 95% of requests under 500ms, 99% under 1s
    'http_req_failed': ['rate<0.05'], // Error rate under 5%
    'error_rate': ['rate<0.05'],
    'checks': ['rate>0.95'], // 95% of checks should pass
  },
};

const BASE_URL = __ENV.BASE_URL || 'http://localhost:5000';

// Test data
const testUsers = [
  { username: 'testuser1', password: 'password123' },
  { username: 'testuser2', password: 'password123' },
  { username: 'testuser3', password: 'password123' },
];

let authToken = null;

export function setup() {
  // Create test users if needed
  console.log('Setting up load test...');
  
  // Try to sign in with existing test user
  const loginResponse = http.post(`${BASE_URL}/api/auth/signin`, 
    JSON.stringify({
      username: 'testuser1',
      password: 'password123'
    }), 
    {
      headers: { 'Content-Type': 'application/json' },
    }
  );
  
  if (loginResponse.status === 200) {
    console.log('Using existing test user');
    return { authToken: loginResponse.json('token') };
  }
  
  // Create test user if sign in failed
  const signupResponse = http.post(`${BASE_URL}/api/auth/signup`, 
    JSON.stringify({
      username: 'testuser1',
      password: 'password123',
      email: 'testuser1@example.com'
    }), 
    {
      headers: { 'Content-Type': 'application/json' },
    }
  );
  
  if (signupResponse.status === 201) {
    console.log('Created test user');
    return { authToken: signupResponse.json('token') };
  }
  
  console.log('Failed to setup test user, continuing without auth');
  return { authToken: null };
}

export default function(data) {
  const authHeaders = data.authToken ? {
    'Authorization': `Bearer ${data.authToken}`,
    'Content-Type': 'application/json'
  } : {
    'Content-Type': 'application/json'
  };

  // Test scenarios with different weights
  const scenario = Math.random();
  
  if (scenario < 0.4) {
    // 40% - Browse dashboard and surebets
    testDashboardFlow(authHeaders);
  } else if (scenario < 0.7) {
    // 30% - API interactions
    testAPIFlow(authHeaders);
  } else if (scenario < 0.9) {
    // 20% - Authentication flow
    testAuthFlow();
  } else {
    // 10% - Heavy operations
    testHeavyOperations(authHeaders);
  }
  
  sleep(1 + Math.random() * 2); // Random sleep between 1-3 seconds
}

function testDashboardFlow(headers) {
  const responses = http.batch([
    ['GET', `${BASE_URL}/`, null, { headers }],
    ['GET', `${BASE_URL}/api/get_surebets`, null, { headers }],
    ['GET', `${BASE_URL}/api/bookmakers`, null, { headers }],
    ['GET', `${BASE_URL}/api/markets`, null, { headers }],
  ]);
  
  responses.forEach((response, index) => {
    const endpointNames = ['homepage', 'surebets', 'bookmakers', 'markets'];
    
    check(response, {
      [`${endpointNames[index]} status is 200`]: (r) => r.status === 200,
      [`${endpointNames[index]} response time < 500ms`]: (r) => r.timings.duration < 500,
    });
    
    errorRate.add(response.status >= 400);
    responseTime.add(response.timings.duration);
    requestCount.add(1);
  });
}

function testAPIFlow(headers) {
  // Test API endpoints
  const apiRequests = [
    http.get(`${BASE_URL}/api/health`, { headers }),
    http.get(`${BASE_URL}/api/get_notifications`, { headers }),
    http.get(`${BASE_URL}/api/rate-limit-status`, { headers }),
    http.get(`${BASE_URL}/metrics`, { headers: { 'Accept': 'text/plain' } }),
  ];
  
  apiRequests.forEach((response, index) => {
    const endpoints = ['health', 'notifications', 'rate-limit', 'metrics'];
    
    check(response, {
      [`API ${endpoints[index]} is accessible`]: (r) => r.status < 400,
      [`API ${endpoints[index]} responds quickly`]: (r) => r.timings.duration < 1000,
    });
    
    errorRate.add(response.status >= 400);
    responseTime.add(response.timings.duration);
    requestCount.add(1);
  });
}

function testAuthFlow() {
  // Test authentication endpoints
  const randomUser = testUsers[Math.floor(Math.random() * testUsers.length)];
  
  // Sign in
  const signinResponse = http.post(`${BASE_URL}/api/auth/signin`,
    JSON.stringify(randomUser),
    {
      headers: { 'Content-Type': 'application/json' },
    }
  );
  
  check(signinResponse, {
    'signin request completed': (r) => r.status === 200 || r.status === 401,
    'signin response time < 1s': (r) => r.timings.duration < 1000,
  });
  
  errorRate.add(signinResponse.status >= 500); // Only count server errors
  responseTime.add(signinResponse.timings.duration);
  requestCount.add(1);
  
  // Check auth status
  const authHeaders = signinResponse.status === 200 ? {
    'Authorization': `Bearer ${signinResponse.json('token')}`,
    'Content-Type': 'application/json'
  } : {
    'Content-Type': 'application/json'
  };
  
  const meResponse = http.get(`${BASE_URL}/api/auth/me`, { headers: authHeaders });
  
  check(meResponse, {
    'auth check completed': (r) => r.status === 200 || r.status === 401,
    'auth check response time < 500ms': (r) => r.timings.duration < 500,
  });
  
  errorRate.add(meResponse.status >= 500);
  responseTime.add(meResponse.timings.duration);
  requestCount.add(1);
}

function testHeavyOperations(headers) {
  // Test computationally heavy endpoints
  const heavyRequests = [
    http.get(`${BASE_URL}/api/surebets?sport=football&minProfit=2`, { headers }),
    http.post(`${BASE_URL}/api/calculate_stakes`, 
      JSON.stringify({
        legs: [
          { bookmaker: 'Bet365', odds: 2.1, stake: 100 },
          { bookmaker: 'William Hill', odds: 2.2, stake: 90 }
        ]
      }), 
      { headers }
    ),
  ];
  
  heavyRequests.forEach((response, index) => {
    const operations = ['filtered-surebets', 'stake-calculation'];
    
    check(response, {
      [`Heavy operation ${operations[index]} completes`]: (r) => r.status < 500,
      [`Heavy operation ${operations[index]} under 2s`]: (r) => r.timings.duration < 2000,
    });
    
    errorRate.add(response.status >= 400);
    responseTime.add(response.timings.duration);
    requestCount.add(1);
  });
}

export function teardown(data) {
  console.log('Load test completed');
  console.log(`Test duration: ${__ENV.ITERATION_DURATION || 'unknown'}`);
}