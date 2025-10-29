import { test, expect } from '@playwright/test';

test.describe('Game Detail Page', () => {
  test.beforeEach(async ({ page }) => {
    // Login first
    await page.goto('/login');
    await page.getByPlaceholder('Username').fill('rebecka');
    await page.getByPlaceholder('Password').fill('secret');
    await page.getByRole('button', { name: /login/i }).click();
    await expect(page).toHaveURL('/games');
  });

  test('should display game detail page', async ({ page }) => {
    // Click on first game
    const playButton = page.getByRole('button', { name: /play/i }).first();
    await playButton.click();

    // Should navigate to game page
    await expect(page).toHaveURL(/\/games\/.+/);

    // Should show game name as heading
    await expect(page.getByTestId('game-title')).toBeVisible();

    // Should show Back to Games button
    await expect(page.getByTestId('back-to-games')).toBeVisible();
  });

  test('should display game launch container', async ({ page }) => {
    await page.goto('/games/feastingfox');

    // Should show game launch container
    await expect(page.getByTestId('game-launch-container')).toBeVisible();
  });

  test('should navigate back to games list', async ({ page }) => {
    // Go to a game
    await page.goto('/games/feastingfox');

    // Click Back to Games button
    await page.getByTestId('back-to-games').click();

    // Should be back on games list
    await expect(page).toHaveURL('/games');
    await expect(page.getByTestId('games-title')).toBeVisible();
  });

  test('should show 404 for non-existent game', async ({ page }) => {
    // Try to access a game that doesn't exist
    await page.goto('/games/nonexistentgamecode123');

    // Should show "Game Not Found" or similar
    await expect(page.getByText(/not found/i)).toBeVisible();
  });

  test('should load game launcher script', async ({ page }) => {
    await page.goto('/games/feastingfox');

    // Wait for script to potentially load
    await page.waitForTimeout(2000);

    // Check if comeon global object exists
    const hasComeonScript = await page.evaluate(() => {
      return typeof (window as any).comeon !== 'undefined';
    });

    expect(hasComeonScript).toBe(true);
  });

  test('should display game iframe after launch', async ({ page }) => {
    await page.goto('/games/feastingfox');

    // Wait for game to potentially launch
    await page.waitForTimeout(2000);

    // Check if iframe was created in game-launch div
    const iframe = page.locator('#game-launch iframe');
    const iframeExists = await iframe.count();

    // Iframe should exist (even if it gets 403 error from CDN)
    expect(iframeExists).toBeGreaterThan(0);
  });

  test('should maintain authentication on game page', async ({ page }) => {
    await page.goto('/games/feastingfox');

    // Should not redirect to login
    await expect(page).toHaveURL(/\/games\/feastingfox/);
  });
});
