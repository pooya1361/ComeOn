import { test, expect } from '@playwright/test';

test.describe('Games List Page', () => {
  test.beforeEach(async ({ page }) => {
    // Login first
    await page.goto('/login');
    await page.getByPlaceholder('Username').fill('rebecka');
    await page.getByPlaceholder('Password').fill('secret');
    await page.getByRole('button', { name: /login/i }).click();
    await expect(page).toHaveURL('/games');
  });

  test('should display games list', async ({ page }) => {
    // Check page title
    await expect(page.getByTestId('games-title')).toBeVisible();

    // Should show games grid
    await expect(page.getByTestId('games-grid')).toBeVisible();

    // Should show at least one Play button (indicating games are loaded)
    await expect(page.getByRole('button', { name: /play/i }).first()).toBeVisible();
  });

  test('should display search bar', async ({ page }) => {
    // Check for search input
    const searchInput = page.getByPlaceholder(/search games/i);
    await expect(searchInput).toBeVisible();
  });

  test('should filter games by search term', async ({ page }) => {
    const searchInput = page.getByPlaceholder(/search games/i);

    // Type in search box
    await searchInput.fill('fox');

    // Wait a bit for filtering
    await page.waitForTimeout(500);

    // Should show games count text
    await expect(page.getByText(/showing \d+ game/i)).toBeVisible();
  });

  test('should display category filters', async ({ page }) => {
    // Should show category buttons
    await expect(page.getByRole('button', { name: /all/i })).toBeVisible();
  });

  test('should filter games by category', async ({ page }) => {
    // Click on a category button (not "All")
    const categoryButtons = page.getByRole('button');
    const secondCategory = categoryButtons.nth(1); // Skip "All" button

    await secondCategory.click();

    // Should still show games (filtered)
    await expect(page.getByText(/showing \d+ game/i)).toBeVisible();
  });

  test('should show game count', async ({ page }) => {
    // Should display count
    await expect(page.getByText(/showing \d+ game/i)).toBeVisible();
  });

  test('should navigate to game when play button is clicked', async ({ page }) => {
    // Find first Play button and click it
    const playButton = page.getByRole('button', { name: /play/i }).first();
    await playButton.click();

    // Should navigate to game detail page
    await expect(page).toHaveURL(/\/games\/.+/);

    // Should show Back to Games button
    await expect(page.getByRole('button', { name: /back to games/i })).toBeVisible();
  });

  test('should show no results message when search has no matches', async ({ page }) => {
    const searchInput = page.getByPlaceholder(/search games/i);

    // Type something that won't match
    await searchInput.fill('zzzzzznonexistentgame');

    // Wait for filtering
    await page.waitForTimeout(500);

    // Should show "no games found" message
    await expect(page.getByTestId('no-results')).toBeVisible();
  });
});
