import { test, expect } from '@playwright/test';
import { injectAxe, checkA11y } from 'axe-playwright';

test.describe('ArbiBoard Full User Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Inject axe for accessibility testing
    await injectAxe(page);
  });

  test('Complete user journey: signup → dashboard → bet → analysis', async ({ page }) => {
    // 1. Landing page and signup
    await page.goto('/');
    
    // Check landing page accessibility
    await checkA11y(page, null, {
      detailedReport: true,
      detailedReportOptions: { html: true },
    });

    // Verify landing page content
    await expect(page.locator('h1')).toContainText('Professional Sports Betting');
    await expect(page.locator('[data-testid="stats-bookmakers"]')).toContainText('400+');
    await expect(page.locator('[data-testid="stats-roi"]')).toContainText('8.7%');

    // Start signup process
    await page.click('button:has-text("Start Free Trial")');
    
    // Should redirect to Replit OAuth
    await expect(page).toHaveURL(/replit.com\/oidc-consent/);
    
    // Mock successful login (in real test, this would be handled by OAuth)
    await page.goto('/dashboard');

    // 2. Dashboard verification
    await expect(page.locator('h1')).toContainText('Dashboard');
    
    // Check accessibility of dashboard
    await checkA11y(page, '.dashboard-content', {
      rules: {
        'color-contrast': { enabled: true },
        'keyboard-navigation': { enabled: true },
      },
    });

    // Verify dashboard metrics
    await expect(page.locator('[data-testid="today-profit"]')).toBeVisible();
    await expect(page.locator('[data-testid="live-opportunities"]')).toBeVisible();
    await expect(page.locator('[data-testid="monthly-roi"]')).toBeVisible();
    await expect(page.locator('[data-testid="active-bookmakers"]')).toBeVisible();

    // Verify live opportunities table loads
    await page.waitForSelector('[data-testid="opportunities-table"]');
    const opportunitiesCount = await page.locator('[data-testid="opportunity-row"]').count();
    expect(opportunitiesCount).toBeGreaterThan(0);

    // 3. Dutch Matcher functionality
    await page.click('nav a:has-text("Dutch Matcher")');
    await expect(page).toHaveURL('/matcher');
    
    // Check accessibility of matcher form
    await checkA11y(page, '.matcher-form');

    // Step 1: Market Selection
    await expect(page.locator('h2')).toContainText('Select Market');
    await page.selectOption('[data-testid="sport-select"]', 'football');
    await page.selectOption('[data-testid="market-select"]', 'match_winner');
    await page.click('button:has-text("Next")');

    // Step 2: Bankroll Input
    await expect(page.locator('h2')).toContainText('Bankroll & Settings');
    await page.fill('[data-testid="bankroll-input"]', '1000');
    await page.fill('[data-testid="commission-input"]', '2');
    await page.fill('[data-testid="slippage-input"]', '0.5');
    await page.click('button:has-text("Next")');

    // Step 3: Risk Assessment
    await expect(page.locator('h2')).toContainText('Risk Assessment');
    await page.click('[data-testid="risk-balanced"]');
    await page.click('button:has-text("Calculate")');

    // Step 4: Results
    await page.waitForSelector('[data-testid="calculation-results"]', { timeout: 10000 });
    await expect(page.locator('[data-testid="total-stake"]')).toBeVisible();
    await expect(page.locator('[data-testid="expected-profit"]')).toBeVisible();
    await expect(page.locator('[data-testid="roi-percentage"]')).toBeVisible();

    // Verify results table
    const stakesTable = page.locator('[data-testid="stakes-table"]');
    await expect(stakesTable).toBeVisible();
    const stakesRows = await stakesTable.locator('tbody tr').count();
    expect(stakesRows).toBeGreaterThan(0);

    // 4. Bookmaker Management
    await page.click('nav a:has-text("Bookmakers")');
    await expect(page).toHaveURL('/admin/bookmakers');

    // Check accessibility of virtualized list
    await checkA11y(page, '.bookmaker-list');

    // Test search functionality
    await page.fill('[data-testid="bookmaker-search"]', 'bet365');
    await page.waitForTimeout(1000); // Wait for search debounce
    
    const searchResults = await page.locator('[data-testid="bookmaker-item"]').count();
    expect(searchResults).toBeGreaterThan(0);

    // Test country filter
    await page.selectOption('[data-testid="country-filter"]', 'GB');
    await page.waitForTimeout(1000);

    // Verify status indicators
    await expect(page.locator('[data-testid="status-online"]').first()).toBeVisible();

    // 5. ML Predictions
    await page.click('nav a:has-text("ML Predictions")');
    await expect(page).toHaveURL('/ml-predictions');

    // Check accessibility of predictions interface
    await checkA11y(page, '.predictions-container');

    // Test prediction request
    await page.click('[data-testid="predict-button"]');
    await page.waitForSelector('[data-testid="prediction-results"]', { timeout: 15000 });
    
    const predictions = await page.locator('[data-testid="prediction-item"]').count();
    expect(predictions).toBeGreaterThan(0);

    // Verify prediction confidence scores
    const confidenceScores = page.locator('[data-testid="confidence-score"]');
    const firstScore = await confidenceScores.first().textContent();
    expect(parseFloat(firstScore || '0')).toBeGreaterThan(0);

    // 6. Referral Dashboard
    await page.click('nav a:has-text("Referrals")');
    await expect(page).toHaveURL('/affiliate');

    // Check accessibility of affiliate dashboard
    await checkA11y(page, '.affiliate-dashboard');

    // Verify referral link generation
    await expect(page.locator('[data-testid="referral-link"]')).toBeVisible();
    
    // Test copy referral link
    await page.click('[data-testid="copy-link-button"]');
    // Verify toast notification appears
    await expect(page.locator('.toast')).toContainText('Link copied');

    // 7. API Documentation
    await page.click('nav a:has-text("API Docs")');
    await expect(page).toHaveURL('/docs');

    // Verify Swagger UI loads
    await page.waitForSelector('.swagger-ui', { timeout: 10000 });
    await expect(page.locator('.swagger-ui')).toBeVisible();

    // Test API authentication
    await page.click('[data-testid="authorize-button"]');
    await page.fill('[data-testid="api-key-input"]', 'test-api-key');
    await page.click('button:has-text("Authorize")');

    // 8. Settings and Profile
    await page.click('[data-testid="user-menu"]');
    await page.click('a:has-text("Settings")');

    // Test language switching
    await page.selectOption('[data-testid="language-select"]', 'it');
    await page.waitForTimeout(1000);
    
    // Verify Italian translations loaded
    await expect(page.locator('nav a').first()).toContainText('Cruscotto');

    // Switch back to English
    await page.selectOption('[data-testid="language-select"]', 'en');
    await page.waitForTimeout(1000);

    // 9. Mobile responsiveness test
    await page.setViewportSize({ width: 375, height: 667 }); // iPhone SE
    
    // Verify mobile navigation
    await page.click('[data-testid="mobile-menu-button"]');
    await expect(page.locator('[data-testid="mobile-navigation"]')).toBeVisible();
    
    // Test mobile dashboard
    await page.click('nav a:has-text("Dashboard")');
    await expect(page.locator('.dashboard-mobile')).toBeVisible();

    // Reset to desktop view
    await page.setViewportSize({ width: 1280, height: 720 });

    // 10. Performance verification
    const navigationPromise = page.waitForLoadState('networkidle');
    await page.goto('/dashboard');
    await navigationPromise;

    // Measure page load performance
    const performanceMetrics = await page.evaluate(() => {
      const perfData = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      return {
        loadTime: perfData.loadEventEnd - perfData.loadEventStart,
        domContentLoaded: perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart,
        firstContentfulPaint: perfData.loadEventEnd - perfData.fetchStart,
      };
    });

    // Verify performance thresholds
    expect(performanceMetrics.loadTime).toBeLessThan(3000); // 3 seconds
    expect(performanceMetrics.domContentLoaded).toBeLessThan(2000); // 2 seconds

    console.log('Performance Metrics:', performanceMetrics);
  });

  test('Accessibility compliance across all pages', async ({ page }) => {
    const pages = [
      '/',
      '/dashboard', 
      '/matcher',
      '/admin/bookmakers',
      '/ml-predictions',
      '/affiliate',
      '/docs'
    ];

    for (const pagePath of pages) {
      await page.goto(pagePath);
      
      // Wait for page to load completely
      await page.waitForLoadState('networkidle');
      
      // Run accessibility audit
      await checkA11y(page, null, {
        detailedReport: true,
        detailedReportOptions: { html: true },
        rules: {
          'color-contrast': { enabled: true },
          'keyboard-navigation': { enabled: true },
          'aria-labels': { enabled: true },
          'heading-structure': { enabled: true },
          'focus-management': { enabled: true },
        },
      });

      console.log(`✅ Accessibility check passed for ${pagePath}`);
    }
  });

  test('Keyboard navigation functionality', async ({ page }) => {
    await page.goto('/dashboard');
    
    // Test tab navigation through main interface
    await page.keyboard.press('Tab'); // Focus first interactive element
    await page.keyboard.press('Tab'); // Navigate to next element
    await page.keyboard.press('Enter'); // Activate focused element
    
    // Test escape key functionality
    await page.keyboard.press('Escape');
    
    // Test arrow key navigation in tables
    const table = page.locator('[data-testid="opportunities-table"]');
    await table.focus();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowUp');
    
    // Verify focus indicators are visible
    const focusedElement = page.locator(':focus');
    await expect(focusedElement).toBeVisible();
  });

  test('Dark mode functionality', async ({ page }) => {
    await page.goto('/dashboard');
    
    // Toggle dark mode
    await page.click('[data-testid="theme-toggle"]');
    
    // Verify dark mode classes applied
    const html = page.locator('html');
    await expect(html).toHaveClass(/dark/);
    
    // Check dark mode colors
    const dashboard = page.locator('.dashboard-content');
    const backgroundColor = await dashboard.evaluate(el => 
      window.getComputedStyle(el).backgroundColor
    );
    
    // Dark background should be dark (not white)
    expect(backgroundColor).not.toBe('rgb(255, 255, 255)');
    
    // Toggle back to light mode
    await page.click('[data-testid="theme-toggle"]');
    await expect(html).not.toHaveClass(/dark/);
  });
});