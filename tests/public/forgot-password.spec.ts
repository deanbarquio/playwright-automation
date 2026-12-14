import { test, expect } from '../fixtures';

/**
 * 📘 GUIDE – tests/public/<name>.spec.ts  (one spec file per page)
 *
 * WHAT THIS FILE IS
 *   A "spec": the checklist of what should happen on one page. It uses the
 *   page object for WHERE things are and only says WHAT to do and check.
 *   Start with this file: it is the simplest spec.
 *
 * WHAT TO PUT HERE
 *   1. Import `test` and `expect` from '../fixtures' (not '@playwright/test').
 *   2. One `test.describe('<Page name>', ...)` grouping the page's tests.
 *   3. `test.beforeEach` to open the page before every test.
 *   4. One `test(...)` per behaviour. Each test:
 *        - asks for what it needs in { } (page, forgotPasswordPage, ...)
 *        - DOES something (click, fill)
 *        - CHECKS the result with `expect`
 *
 * WHAT TO TEST ON A PAGE (a good starting list)
 *   - it renders: the main elements are visible
 *   - empty / wrong input is rejected
 *   - each link and button goes where it should
 *
 * WHERE SPECS GO
 *   tests/public/  pages you see logged OUT (no account needed)
 *   tests/app/     pages you see logged IN (starts with the saved session)
 *
 * NAMING
 *   File: forgot-password.spec.ts. Test names say what SHOULD happen:
 *   'empty submit stays on /forgot-password', not 'test 1'.
 *
 * Docs: https://playwright.dev/docs/writing-tests · https://playwright.dev/docs/test-assertions
 */

test.describe('Forgot password page', () => {
  test.beforeEach(async ({ forgotPasswordPage }) => {
    await forgotPasswordPage.goto();
  });

  test('renders email field and send button', async ({ forgotPasswordPage }) => {
    await expect(forgotPasswordPage.heading).toBeVisible();
    await expect(forgotPasswordPage.emailInput).toBeVisible();
    await expect(forgotPasswordPage.sendButton).toBeVisible();
  });

  test('empty submit stays on /forgot-password', async ({ page, forgotPasswordPage }) => {
    await forgotPasswordPage.sendButton.click();
    // A regular expression: the URL must END with /forgot-password.
    await expect(page).toHaveURL(/\/forgot-password$/);
  });

  test('back to login link returns to /login', async ({ page, forgotPasswordPage }) => {
    await forgotPasswordPage.backToLoginLink.click();
    await expect(page).toHaveURL(/\/login$/);
  });
});
