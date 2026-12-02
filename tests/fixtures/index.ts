import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { SignupPage } from '../pages/signup.page';
import { ForgotPasswordPage } from '../pages/forgot-password.page';
import { Sidebar } from '../pages/sidebar.component';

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
  blockWrites: async ({ page }, use) => {
    await page.route('**/*', (route) =>
      route.request().method() === 'GET' ? route.continue() : route.abort(),
    );
    await use();
  },
});

export { expect };

export const credentials = {
  email: process.env.TEST_USER_EMAIL ?? '',
  password: process.env.TEST_USER_PASSWORD ?? '',
  get present() {
    return Boolean(this.email && this.password);
  },
};
