import { test, expect } from '../fixtures';

const PROTECTED_ROUTES = ['/dashboard', '/projects', '/users', '/salary', '/billing'];

test.describe('Route guard (logged out)', () => {
  for (const route of PROTECTED_ROUTES) {
    test(`${route} redirects to /login`, async ({ page }) => {
      await page.goto(route);
      await expect(page).toHaveURL(/\/login$/);
    });
  }
});
