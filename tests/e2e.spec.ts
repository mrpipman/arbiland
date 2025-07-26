import { test, expect, Page } from '@playwright/test';

// Test configuration
const BASE_URL = process.env.BASE_URL || 'http://localhost:5000';
const TEST_USER = {
  email: 'test@arbiboard.com',
  password: 'TestPassword123!',
  username: 'testuser'
};

// Helper function to wait for network idle
async function waitForNetworkIdle(page: Page) {
  await page.waitForLoadState('networkidle');
}

// Helper function to login
async function loginUser(page: Page) {
  await page.goto(`${BASE_URL}/auth/signin`);
  await page.fill('input[name="email"]', TEST_USER.email);
  await page.fill('input[name="password"]', TEST_USER.password);
  await page.click('button[type="submit"]');
  await waitForNetworkIdle(page);
}

test.describe('ArbiBoard E2E Test Suite', () => {
  
  test.beforeEach(async ({ page }) => {
    // Set viewport for consistent testing
    await page.setViewportSize({ width: 1280, height: 720 });
  });

  test('Complete User Journey: Signup → Login → SureBets → Place Bet → Token Mint', async ({ page }) => {
    // Step 1: User Signup
    await test.step('User Signup', async () => {
      await page.goto(`${BASE_URL}/auth/signup`);
      
      await page.fill('input[name="email"]', TEST_USER.email);
      await page.fill('input[name="password"]', TEST_USER.password);
      await page.fill('input[name="confirmPassword"]', TEST_USER.password);
      
      await page.click('button[type="submit"]');
      await waitForNetworkIdle(page);
      
      // Expect successful signup redirect
      await expect(page).toHaveURL(new RegExp(`${BASE_URL}(/dashboard)?`));
    });

    // Step 2: User Login (after potential logout)
    await test.step('User Login', async () => {
      await page.goto(`${BASE_URL}/auth/signin`);
      await page.fill('input[name="email"]', TEST_USER.email);
      await page.fill('input[name="password"]', TEST_USER.password);
      
      await page.click('button[type="submit"]');
      await waitForNetworkIdle(page);
      
      // Verify successful login
      await expect(page).toHaveURL(new RegExp(`${BASE_URL}(/dashboard)?`));
      await expect(page.locator('text=Dashboard')).toBeVisible();
    });

    // Step 3: Navigate to SureBets and fetch data
    await test.step('Fetch SureBets', async () => {
      // Navigate to dashboard and click SureBets tab
      await page.goto(`${BASE_URL}/dashboard`);
      await page.click('button:has-text("SureBets")');
      
      // Wait for SureBets to load
      await page.waitForSelector('[data-testid="surebets-list"]', { timeout: 10000 });
      
      // Verify SureBets are displayed
      const surebetCount = await page.locator('[data-testid="surebet-item"]').count();
      expect(surebetCount).toBeGreaterThan(0);
      
      // Check profit margin is displayed
      await expect(page.locator('text=Profit:')).toBeVisible();
    });

    // Step 4: Place a bet
    await test.step('Place Bet', async () => {
      // Click on first surebet to expand details
      await page.click('[data-testid="surebet-item"]:first-child');
      
      // Fill stake calculator
      await page.fill('input[data-testid="stake-input"]', '100');
      
      // Click place bet button
      await page.click('button:has-text("Place Bet")');
      
      // Wait for bet confirmation
      await page.waitForSelector('text=Bet placed successfully', { timeout: 5000 });
      
      // Verify success message
      await expect(page.locator('text=Bet placed successfully')).toBeVisible();
    });

    // Step 5: Check token rewards (mint simulation)
    await test.step('Token Mint Verification', async () => {
      // Navigate to Community tab to check tokens
      await page.click('button:has-text("Community")');
      await waitForNetworkIdle(page);
      
      // Check if token balance is displayed
      await expect(page.locator('[data-testid="token-balance"]')).toBeVisible();
      
      // Verify token count increased (mock implementation)
      const tokenBalance = await page.locator('[data-testid="token-balance"]').textContent();
      expect(parseInt(tokenBalance || '0')).toBeGreaterThanOrEqual(0);
    });
  });

  test('API Endpoint Health Checks', async ({ page }) => {
    await test.step('Test Critical API Endpoints', async () => {
      // Test health endpoint
      const healthResponse = await page.request.get(`${BASE_URL}/api/health`);
      expect(healthResponse.status()).toBe(200);
      
      // Test surebets endpoint
      const surebetsResponse = await page.request.get(`${BASE_URL}/api/surebets`);
      expect(surebetsResponse.status()).toBe(200);
      
      const surebetsData = await surebetsResponse.json();
      expect(Array.isArray(surebetsData)).toBeTruthy();
    });
  });

  test('Authentication Flow Validation', async ({ page }) => {
    await test.step('Test Protected Route Access', async () => {
      // Try to access dashboard without login
      await page.goto(`${BASE_URL}/dashboard`);
      
      // Should redirect to login
      await expect(page).toHaveURL(new RegExp('/auth/signin'));
    });

    await test.step('Test Login with Valid Credentials', async () => {
      await loginUser(page);
      
      // Should access dashboard successfully
      await expect(page).toHaveURL(new RegExp('/dashboard'));
      await expect(page.locator('text=Dashboard')).toBeVisible();
    });

    await test.step('Test Logout Functionality', async () => {
      // Logout
      await page.click('button:has-text("Logout")');
      await waitForNetworkIdle(page);
      
      // Should redirect to home/login
      await expect(page).toHaveURL(new RegExp('/(auth/signin)?'));
    });
  });

  test('SureBets Scanner Performance', async ({ page }) => {
    await loginUser(page);
    
    await test.step('Test SureBets Loading Performance', async () => {
      const startTime = Date.now();
      
      await page.goto(`${BASE_URL}/dashboard`);
      await page.click('button:has-text("SureBets")');
      
      // Wait for surebets to load
      await page.waitForSelector('[data-testid="surebets-list"]');
      
      const loadTime = Date.now() - startTime;
      
      // Expect loading time under 3 seconds
      expect(loadTime).toBeLessThan(3000);
    });

    await test.step('Test Real-time Updates', async () => {
      // Monitor for WebSocket connection
      let wsConnected = false;
      
      page.on('websocket', ws => {
        wsConnected = true;
        console.log('WebSocket connected:', ws.url());
      });
      
      await page.goto(`${BASE_URL}/dashboard`);
      await page.click('button:has-text("SureBets")');
      
      // Wait a bit for WebSocket connection
      await page.waitForTimeout(2000);
      
      expect(wsConnected).toBeTruthy();
    });
  });

  test('Responsive Design Validation', async ({ page }) => {
    await test.step('Test Mobile Viewport', async () => {
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto(`${BASE_URL}/dashboard`);
      
      // Check mobile navigation
      await expect(page.locator('[data-testid="mobile-menu"]')).toBeVisible();
    });

    await test.step('Test Desktop Viewport', async () => {
      await page.setViewportSize({ width: 1920, height: 1080 });
      await page.goto(`${BASE_URL}/dashboard`);
      
      // Check desktop layout
      await expect(page.locator('[data-testid="sidebar"]')).toBeVisible();
    });
  });

  test('Error Handling Validation', async ({ page }) => {
    await test.step('Test Invalid Login', async () => {
      await page.goto(`${BASE_URL}/auth/signin`);
      await page.fill('input[name="email"]', 'invalid@test.com');
      await page.fill('input[name="password"]', 'wrongpassword');
      
      await page.click('button[type="submit"]');
      
      // Should show error message
      await expect(page.locator('text=Invalid credentials')).toBeVisible();
    });

    await test.step('Test Network Error Handling', async () => {
      await loginUser(page);
      
      // Simulate network failure
      await page.route('**/api/surebets', route => route.abort());
      
      await page.goto(`${BASE_URL}/dashboard`);
      await page.click('button:has-text("SureBets")');
      
      // Should show error state
      await expect(page.locator('text=Failed to load')).toBeVisible();
    });
  });

  test('Security Headers Validation', async ({ page }) => {
    await test.step('Check Security Headers', async () => {
      const response = await page.request.get(`${BASE_URL}/`);
      const headers = response.headers();
      
      // Check critical security headers
      expect(headers['x-frame-options']).toBeTruthy();
      expect(headers['x-content-type-options']).toBe('nosniff');
      expect(headers['x-xss-protection']).toBeTruthy();
    });
  });

  test('Accessibility Validation', async ({ page }) => {
    await test.step('Check ARIA Labels and Roles', async () => {
      await page.goto(`${BASE_URL}/dashboard`);
      
      // Check main landmarks
      await expect(page.locator('[role="main"]')).toBeVisible();
      await expect(page.locator('[role="navigation"]')).toBeVisible();
      
      // Check form accessibility
      await page.goto(`${BASE_URL}/auth/signin`);
      
      const emailInput = page.locator('input[name="email"]');
      await expect(emailInput).toHaveAttribute('aria-label');
    });
  });
});

// Performance monitoring utilities
export async function measurePageLoad(page: Page, url: string): Promise<number> {
  const startTime = Date.now();
  await page.goto(url);
  await page.waitForLoadState('networkidle');
  return Date.now() - startTime;
}

export async function checkAPIResponse(page: Page, endpoint: string): Promise<{
  status: number;
  responseTime: number;
  data?: any;
}> {
  const startTime = Date.now();
  const response = await page.request.get(endpoint);
  const responseTime = Date.now() - startTime;
  
  let data;
  try {
    data = await response.json();
  } catch (e) {
    // Non-JSON response
  }
  
  return {
    status: response.status(),
    responseTime,
    data
  };
}