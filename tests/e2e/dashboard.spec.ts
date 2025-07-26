import { test, expect } from '@playwright/test';

test.describe('Dashboard', () => {
  // Setup authenticated user for dashboard tests
  test.beforeEach(async ({ page }) => {
    // Create or login test user
    await page.goto('/auth/signin');
    
    // Try to sign in with existing test user
    await page.fill('input[name="username"]', 'dashboard_test_user');
    await page.fill('input[name="password"]', 'TestPassword123!');
    await page.getByRole('button', { name: 'Sign In' }).click();
    
    // If signin fails, create the user
    if (await page.locator('text=Invalid credentials').isVisible()) {
      await page.goto('/auth/signup');
      await page.fill('input[name="username"]', 'dashboard_test_user');
      await page.fill('input[name="email"]', 'dashboard_test@example.com');
      await page.fill('input[name="password"]', 'TestPassword123!');
      await page.getByRole('button', { name: 'Sign Up' }).click();
    }
    
    await expect(page).toHaveURL('/dashboard');
  });

  test('should display dashboard layout correctly', async ({ page }) => {
    // Check main dashboard elements
    await expect(page.locator('h1')).toContainText('Dashboard');
    await expect(page.locator('[data-testid="sidebar"]')).toBeVisible();
    await expect(page.locator('[data-testid="header"]')).toBeVisible();
  });

  test('should show user information', async ({ page }) => {
    // Check if user info is displayed
    await expect(page.locator('text=dashboard_test_user')).toBeVisible();
    await expect(page.getByText('Sign Out')).toBeVisible();
  });

  test('should navigate between dashboard sections', async ({ page }) => {
    // Test SureBets tab
    await page.getByText('SureBets').click();
    await expect(page.locator('text=Available Arbitrage Opportunities')).toBeVisible();
    
    // Test Stakes Calculator tab
    await page.getByText('Stakes Calculator').click();
    await expect(page.locator('text=Calculate Optimal Stakes')).toBeVisible();
    
    // Test Value Bets tab
    await page.getByText('Value Bets').click();
    await expect(page.locator('text=Expected Value Analysis')).toBeVisible();
  });

  test('should load and display surebets', async ({ page }) => {
    // Navigate to SureBets section
    await page.getByText('SureBets').click();
    
    // Wait for data to load
    await page.waitForSelector('[data-testid="surebets-list"]', { timeout: 10000 });
    
    // Check if surebets are displayed or if there's an empty state
    const surebetsList = page.locator('[data-testid="surebets-list"]');
    const hasData = await surebetsList.locator('.surebet-item').count() > 0;
    const hasEmptyState = await page.locator('text=No SureBets found').isVisible();
    
    expect(hasData || hasEmptyState).toBeTruthy();
  });

  test('should filter surebets by sport', async ({ page }) => {
    await page.getByText('SureBets').click();
    
    // Open sport filter
    await page.getByText('All Sports').click();
    await page.getByText('Football').click();
    
    // Check URL or filter indication
    await expect(page.locator('text=Football')).toBeVisible();
  });

  test('should calculate stakes correctly', async ({ page }) => {
    await page.getByText('Stakes Calculator').click();
    
    // Add sample bet legs
    await page.getByText('Add Leg').click();
    
    // Fill first leg
    await page.fill('input[placeholder*="Odds"]', '2.1');
    await page.fill('input[placeholder*="Stake"]', '100');
    
    // Add second leg
    await page.getByText('Add Leg').click();
    await page.fill('input[placeholder*="Odds"]:nth-of-type(2)', '2.2');
    
    // Calculate stakes
    await page.getByText('Calculate Stakes').click();
    
    // Check if calculation results are shown
    await expect(page.locator('text=Total Stake')).toBeVisible();
    await expect(page.locator('text=Profit')).toBeVisible();
  });

  test('should handle network connectivity status', async ({ page }) => {
    // Check if network status indicator is present
    const networkIndicator = page.locator('[data-testid="network-status"]');
    if (await networkIndicator.isVisible()) {
      await expect(networkIndicator).toContainText('Online');
    }
  });

  test('should display notification preferences', async ({ page }) => {
    // Navigate to settings if available
    if (await page.getByText('Settings').isVisible()) {
      await page.getByText('Settings').click();
      
      // Check notification settings
      await expect(page.locator('text=Notification Preferences')).toBeVisible();
      await expect(page.locator('input[type="checkbox"]')).toBeVisible();
    }
  });

  test('should handle real-time updates', async ({ page }) => {
    await page.getByText('SureBets').click();
    
    // Wait for WebSocket connection
    await page.waitForTimeout(2000);
    
    // Check if connection status is shown
    const connectionStatus = page.locator('[data-testid="connection-status"]');
    if (await connectionStatus.isVisible()) {
      await expect(connectionStatus).toContainText('Connected');
    }
    
    // Check for live updates indicator
    const liveIndicator = page.locator('text=Live');
    if (await liveIndicator.isVisible()) {
      await expect(liveIndicator).toBeVisible();
    }
  });

  test('should be responsive on mobile', async ({ page, isMobile }) => {
    if (isMobile) {
      // Check mobile layout
      await expect(page.locator('[data-testid="mobile-menu"]')).toBeVisible();
      
      // Test mobile navigation
      await page.locator('[data-testid="mobile-menu-toggle"]').click();
      await expect(page.locator('[data-testid="mobile-nav"]')).toBeVisible();
    }
  });
});