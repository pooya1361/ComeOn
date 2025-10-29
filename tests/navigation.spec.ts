import { test, expect } from '@playwright/test';

test.describe('Navigation and Header', () => {
  test.beforeEach(async ({ page }) => {
    // Login first
    await page.goto('/login');
    await page.getByPlaceholder('Username').fill('rebecka');
    await page.getByPlaceholder('Password').fill('secret');
    await page.getByRole('button', { name: /login/i }).click();
    await expect(page).toHaveURL('/games');
  });

  test('should display header with logo', async ({ page }) => {
    // Check if logo image is visible
    const logo = page.locator('img[alt="logo"]');
    await expect(logo).toBeVisible();
  });

  test('should display user info in header', async ({ page }) => {
    // Should show player name
    await expect(page.getByTestId('player-name')).toBeVisible();
  });

  test('should display logout button', async ({ page }) => {
    // Should show logout button
    await expect(page.getByRole('button', { name: /logout/i })).toBeVisible();
  });

  test('should navigate to home when logo is clicked', async ({ page }) => {
    // Go to games page first
    await page.goto('/games');

    // Click logo
    const logo = page.locator('a[href="/"]').first();
    await logo.click();

    // Should redirect to games (since home redirects to games when logged in)
    await expect(page).toHaveURL('/games');
  });

  test('should logout successfully', async ({ page }) => {
    // Click logout button
    await page.getByRole('button', { name: /logout/i }).click();

    // Should redirect to login page
    await expect(page).toHaveURL('/login');

    // Try to access games page
    await page.goto('/games');

    // Should be redirected back to login
    await expect(page).toHaveURL('/login');
  });

  test('should protect routes when not authenticated', async ({ page }) => {
    // Logout first
    await page.getByRole('button', { name: /logout/i }).click();

    // Try to access games page
    await page.goto('/games');

    // Should redirect to login
    await expect(page).toHaveURL('/login');

    // Try to access game detail
    await page.goto('/games/feastingfox');

    // Should redirect to login
    await expect(page).toHaveURL('/login');
  });

  test('should show mobile menu button on small screens', async ({ page }) => {
    // Set viewport to mobile size
    await page.setViewportSize({ width: 375, height: 667 });

    // Reload to apply viewport
    await page.reload();

    // Mobile menu button should be visible
    const mobileMenuButton = page.locator('button[aria-label*="menu"]');
    await expect(mobileMenuButton).toBeVisible();
  });

  test('should open mobile menu when hamburger is clicked', async ({ page }) => {
    // Set viewport to mobile size
    await page.setViewportSize({ width: 375, height: 667 });
    await page.reload();

    // Click mobile menu button
    const mobileMenuButton = page.locator('button[aria-label*="menu"]').first();
    await mobileMenuButton.click();

    // Mobile menu should be visible
    await expect(page.getByRole('navigation', { name: /mobile/i })).toBeVisible();

    // Logout button should be in mobile menu
    await expect(page.getByRole('button', { name: /logout/i })).toBeVisible();
  });
});
