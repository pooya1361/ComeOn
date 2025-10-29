import { test, expect } from '@playwright/test';

test.describe('Login Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Start from the home page
    await page.goto('/');
  });

  test('should redirect to login page when not authenticated', async ({ page }) => {
    // Should redirect to /login
    await expect(page).toHaveURL('/login');
  });

  test('should display login form', async ({ page }) => {
    await page.goto('/login');

    // Check for login form elements
    await expect(page.getByPlaceholder('Username')).toBeVisible();
    await expect(page.getByPlaceholder('Password')).toBeVisible();
    await expect(page.getByRole('button', { name: /login/i })).toBeVisible();
  });

  test('should show error on invalid credentials', async ({ page }) => {
    await page.goto('/login');

    // Fill in invalid credentials
    await page.getByPlaceholder('Username').fill('invalid');
    await page.getByPlaceholder('Password').fill('wrongpassword');
    await page.getByRole('button', { name: /login/i }).click();

    // Should show error message
    await expect(page.getByTestId('login-error')).toBeVisible();
    await expect(page.getByTestId('login-error')).toContainText(/invalid username or password/i);
  });

  test('should successfully login with valid credentials', async ({ page }) => {
    await page.goto('/login');

    // Fill in valid credentials (from README)
    await page.getByPlaceholder('Username').fill('rebecka');
    await page.getByPlaceholder('Password').fill('secret');
    await page.getByRole('button', { name: /login/i }).click();

    // Should redirect to games page
    await expect(page).toHaveURL('/games');

    // Should show games list
    await expect(page.getByRole('heading', { name: 'Games' })).toBeVisible();
  });

  test('should persist login after page refresh', async ({ page }) => {
    await page.goto('/login');

    // Login
    await page.getByPlaceholder('Username').fill('rebecka');
    await page.getByPlaceholder('Password').fill('secret');
    await page.getByRole('button', { name: /login/i }).click();

    // Wait for navigation
    await expect(page).toHaveURL('/games');

    // Refresh the page
    await page.reload();

    // Should still be on games page (not redirected to login)
    await expect(page).toHaveURL('/games');
  });
});
