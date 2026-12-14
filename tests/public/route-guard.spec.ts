import { test, expect } from '../fixtures';

/**
 * 📘 GUIDE – generating tests from a list (data-driven tests)
 *
 * WHAT THIS FILE CHECKS
 *   A "route guard" is the app code that sends logged-out users to /login when
 *   they open a private page. These tests run logged out (the `public` project
 *   has no saved session), so every private page must redirect to /login.
 *
 * TECHNIQUE: a `test(...)` inside a `for` loop
 *   One test per item, each with its own name and its own pass/fail in the
 *   report. To test another page, add it to the list. No new test code needed.
 *   Use this whenever several tests are the same steps with different data.
 */

const PROTECTED_ROUTES = ['/dashboard', '/projects', '/users', '/salary', '/billing'];

test.describe('Route guard (logged out)', () => {
  for (const route of PROTECTED_ROUTES) {
    test(`${route} redirects to /login`, async ({ page }) => {
      await page.goto(route);
      await expect(page).toHaveURL(/\/login$/);
    });
  }
});
