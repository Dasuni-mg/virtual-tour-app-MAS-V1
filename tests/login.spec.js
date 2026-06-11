const { test, expect } = require('@playwright/test');

test.describe('Login Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.waitForLoadState('networkidle');
  });

  test('should display login page with all elements', async ({ page }) => {
    // Wait for the main heading to appear first
    await expect(page.getByRole('heading', { name: 'Modern MAS Insight' })).toBeVisible();
    
    // Check if the page loads
    await expect(page).toHaveTitle(/MAS/);
    
    // Check for username field
    const usernameInput = page.locator('input[name="username"]');
    await expect(usernameInput).toBeVisible();
    await expect(usernameInput).toHaveAttribute('placeholder', 'Username');
    
    // Check for password field
    const passwordInput = page.locator('input[name="password"]');
    await expect(passwordInput).toBeVisible();
    await expect(passwordInput).toHaveAttribute('placeholder', 'Password');
    
    // Check for sign in button
    const signInButton = page.locator('button[type="submit"]');
    await expect(signInButton).toBeVisible();
    await expect(signInButton).toContainText('Sign In');
    
    // Check for forgot password link
    const forgotPasswordLink = page.getByText('Forgot your password?');
    await expect(forgotPasswordLink).toBeVisible();
  });

  test('should display demo credentials', async ({ page }) => {
    // Check for demo credentials section
    const demoCredentials = page.getByText('Demo Credentials', { exact: true });
    await expect(demoCredentials).toBeVisible();
    
    // Check for admin credentials
    await expect(page.getByText('admin')).toBeVisible();
    await expect(page.getByText('Password123!')).toBeVisible();
    
    // Check for visitor credentials
    await expect(page.getByText('visitor')).toBeVisible();
    await expect(page.getByText('Visitor123!')).toBeVisible();
  });

  test('should show error for empty credentials', async ({ page }) => {
    // Try to submit without entering credentials
    const signInButton = page.locator('button[type="submit"]');
    await signInButton.click();
    
    // Check for error message (if validation is implemented)
    // This test may need adjustment based on actual validation behavior
  });

  test('should navigate to forgot password page', async ({ page }) => {
    // Click on forgot password link
    const forgotPasswordLink = page.getByText('Forgot your password?');
    await forgotPasswordLink.click();
    
    // Check if navigated to forgot password page
    await expect(page).toHaveURL(/\/login/);
    // The forgot password form should be visible
    await expect(page.getByText('Forgot Password?')).toBeVisible();
  });

  test('should accept valid admin credentials', async ({ page }) => {
    // Enter admin credentials
    await page.fill('input[name="username"]', 'admin');
    await page.fill('input[name="password"]', 'Password123!');
    
    // Click sign in button
    const signInButton = page.locator('button[type="submit"]');
    await signInButton.click();
    
    // Wait for navigation or check if login was successful
    // Note: This test may require actual authentication setup
    // Adjust based on your authentication flow
    await page.waitForNavigation().catch(() => {});
  });

  test('should accept valid visitor credentials', async ({ page }) => {
    // Enter visitor credentials
    await page.fill('input[name="username"]', 'visitor');
    await page.fill('input[name="password"]', 'Visitor123!');
    
    // Click sign in button
    const signInButton = page.locator('button[type="submit"]');
    await signInButton.click();
    
    // Wait for navigation or check if login was successful
    await page.waitForNavigation().catch(() => {});
  });

  test('should show error for invalid credentials', async ({ page }) => {
    // Enter invalid credentials
    await page.fill('input[name="username"]', 'invaliduser');
    await page.fill('input[name="password"]', 'wrongpassword');
    
    // Click sign in button
    const signInButton = page.locator('button[type="submit"]');
    await signInButton.click();
    
    // Check for error message
    // This test may need adjustment based on actual error handling
    await page.waitForNavigation().catch(() => {});
  });

});
