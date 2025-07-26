import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  const testUser = {
    username: 'testuser_e2e',
    email: 'testuser_e2e@example.com',
    password: 'SecurePassword123!',
  };

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should redirect unauthenticated users to signin', async ({ page }) => {
    await expect(page).toHaveURL(/\/auth\/signin/);
    await expect(page.locator('h1')).toContainText('Sign In');
  });

  test('should allow user signup', async ({ page }) => {
    await page.goto('/auth/signin');
    await page.getByText('Create an account').click();
    
    await expect(page).toHaveURL(/\/auth\/signup/);
    
    // Fill signup form
    await page.fill('input[name="username"]', testUser.username);
    await page.fill('input[name="email"]', testUser.email);
    await page.fill('input[name="password"]', testUser.password);
    
    // Submit form
    await page.getByRole('button', { name: 'Sign Up' }).click();
    
    // Should redirect to dashboard on success
    await expect(page).toHaveURL('/dashboard');
    await expect(page.locator('h1')).toContainText('Dashboard');
  });

  test('should allow user signin', async ({ page }) => {
    await page.goto('/auth/signin');
    
    // Fill signin form
    await page.fill('input[name="username"]', testUser.username);
    await page.fill('input[name="password"]', testUser.password);
    
    // Submit form
    await page.getByRole('button', { name: 'Sign In' }).click();
    
    // Should redirect to dashboard on success
    await expect(page).toHaveURL('/dashboard');
    await expect(page.locator('h1')).toContainText('Dashboard');
  });

  test('should show error for invalid credentials', async ({ page }) => {
    await page.goto('/auth/signin');
    
    // Fill signin form with invalid credentials
    await page.fill('input[name="username"]', 'nonexistent');
    await page.fill('input[name="password"]', 'wrongpassword');
    
    // Submit form
    await page.getByRole('button', { name: 'Sign In' }).click();
    
    // Should show error message
    await expect(page.locator('[role="alert"]')).toBeVisible();
    await expect(page.locator('[role="alert"]')).toContainText('Invalid credentials');
  });

  test('should allow user signout', async ({ page }) => {
    // First sign in
    await page.goto('/auth/signin');
    await page.fill('input[name="username"]', testUser.username);
    await page.fill('input[name="password"]', testUser.password);
    await page.getByRole('button', { name: 'Sign In' }).click();
    
    await expect(page).toHaveURL('/dashboard');
    
    // Click sign out
    await page.getByText('Sign Out').click();
    
    // Should redirect to signin page
    await expect(page).toHaveURL(/\/auth\/signin/);
  });

  test('should validate form inputs', async ({ page }) => {
    await page.goto('/auth/signup');
    
    // Try to submit empty form
    await page.getByRole('button', { name: 'Sign Up' }).click();
    
    // Should show validation errors
    await expect(page.locator('text=Username is required')).toBeVisible();
    await expect(page.locator('text=Email is required')).toBeVisible();
    await expect(page.locator('text=Password is required')).toBeVisible();
    
    // Test invalid email
    await page.fill('input[name="email"]', 'invalid-email');
    await page.blur('input[name="email"]');
    await expect(page.locator('text=Invalid email')).toBeVisible();
    
    // Test weak password
    await page.fill('input[name="password"]', '123');
    await page.blur('input[name="password"]');
    await expect(page.locator('text=Password must be at least 8 characters')).toBeVisible();
  });
});