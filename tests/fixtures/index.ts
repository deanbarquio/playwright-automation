import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { SignupPage } from '../pages/signup.page';
import { ForgotPasswordPage } from '../pages/forgot-password.page';
import { Sidebar } from '../pages/sidebar.component';

/**
 * 📘 GUIDE – tests/fixtures/index.ts
 *
 * WHAT THIS FILE IS
 *   The "helper" that builds things and hands them to each test (see
 *   docs/how-tests-work.md, part 2). Every spec imports `test` and `expect`
 *   from HERE, not from '@playwright/test':
 *     import { test, expect } from '../fixtures';
 *
 * WHAT TO PUT HERE
 *   1. One fixture per page object, so a test can just ask for it:
 *        async ({ loginPage }) => { ... }
 *   2. Shared setup that some tests switch on, like `blockWrites` below.
 *   3. Shared values tests need, like `credentials` (read from .env.test).
 *
 * ADDING A NEW PAGE OBJECT (3 lines)
 *   1. import it at the top:            import { ProjectsPage } from '../pages/projects.page';
 *   2. add it to the `Fixtures` type:   projectsPage: ProjectsPage;
 *   3. add it to `base.extend`:         projectsPage: async ({ page }, use) => use(new ProjectsPage(page)),
 *
 * Each test gets its own fresh copy of every fixture, so tests never share state.
 * Docs: https://playwright.dev/docs/test-fixtures
 */

type Fixtures = {
  loginPage: LoginPage;
  signupPage: SignupPage;
  forgotPasswordPage: ForgotPasswordPage;
  sidebar: Sidebar;
  /** Aborts every non-GET request so form tests can never create or change real data. */
  blockWrites: void;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  signupPage: async ({ page }, use) => use(new SignupPage(page)),
  forgotPasswordPage: async ({ page }, use) => use(new ForgotPasswordPage(page)),
  sidebar: async ({ page }, use) => use(new Sidebar(page)),

  // Safety net for form tests: GET requests (loading pages) go through,
  // POST/PUT/DELETE (saving data) are aborted before they reach the server.
  // Use it in any test that submits a form, so tests never create real data.
  blockWrites: async ({ page }, use) => {
    await page.route('**/*', (route) =>
      route.request().method() === 'GET' ? route.continue() : route.abort(),
    );
    await use();
  },
});

export { expect };

/** Test account from .env.test. `credentials.present` is false when it is not filled in. */
export const credentials = {
  email: process.env.TEST_USER_EMAIL ?? '',
  password: process.env.TEST_USER_PASSWORD ?? '',
  get present() {
    return Boolean(this.email && this.password);
  },
};
