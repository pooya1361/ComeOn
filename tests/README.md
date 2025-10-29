# E2E Tests with Playwright

This directory contains end-to-end tests for the ComeOn casino application using Playwright.

## Test Files

- **`login.spec.ts`** - Tests for login functionality
  - Login form display
  - Invalid credentials handling
  - Successful login flow
  - Session persistence

- **`games.spec.ts`** - Tests for games list page
  - Games display
  - Search functionality
  - Category filtering
  - Navigation to game details

- **`game-detail.spec.ts`** - Tests for individual game pages
  - Game page display
  - Game launcher
  - Back navigation
  - 404 handling

- **`navigation.spec.ts`** - Tests for navigation and header
  - Header display
  - Logo navigation
  - Logout functionality
  - Route protection
  - Mobile menu

## Running Tests

### Prerequisites

1. Make sure the backend API server is running:
   ```bash
   json-server --watch mock/mock-data.json --port 3001 --middlewares mock/mock-api.js
   ```

2. The Next.js dev server will start automatically when running tests

### Run all tests
```bash
npm test
```

### Run tests with UI
```bash
npm run test:ui
```

### Run tests in headed mode (see browser)
```bash
npm run test:headed
```

### Run specific test file
```bash
npx playwright test login.spec.ts
```

### View test report
```bash
npm run test:report
```

## Test Coverage

The tests cover:
- ✅ User authentication (login/logout)
- ✅ Route protection
- ✅ Games list display and filtering
- ✅ Search functionality
- ✅ Category filtering
- ✅ Game detail pages
- ✅ Navigation between pages
- ✅ Mobile responsive menu
- ✅ Session persistence
- ✅ Error handling (404, failed login)

## Configuration

Tests are configured in `playwright.config.ts`:
- Base URL: `http://localhost:3000`
- Browser: Chromium (can be extended to Firefox, Safari)
- Parallel execution enabled
- Auto-starts dev server if not running

## Writing New Tests

Follow this pattern:

```typescript
import { test, expect } from '@playwright/test';

test.describe('Feature Name', () => {
  test.beforeEach(async ({ page }) => {
    // Setup (e.g., login)
  });

  test('should do something', async ({ page }) => {
    // Test steps
    await page.goto('/path');

    // Assertions
    await expect(page.getByText('Something')).toBeVisible();
  });
});
```

## CI/CD Integration

These tests can be integrated into CI/CD pipelines:

```yaml
# Example GitHub Actions
- name: Install dependencies
  run: npm ci

- name: Install Playwright Browsers
  run: npx playwright install --with-deps

- name: Run Playwright tests
  run: npm test
```
