import { type Locator, type Page } from '@playwright/test';

/** Page Object for /login. */
export class LoginPage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly rememberMe: Locator;
  readonly loginButton: Locator;
  readonly googleButton: Locator;
  readonly forgotPasswordLink: Locator;
  readonly signupLink: Locator;

  constructor(readonly page: Page) {
    this.emailInput = page.getByLabel('Email address');
    this.passwordInput = page.getByLabel('Password', { exact: true });
    this.rememberMe = page.getByRole('checkbox', { name: 'Remember me' });
    // Submit button label switches to "Logging in…" while the request runs, so match by type.
    this.loginButton = page.locator('form button[type="submit"]');
    this.googleButton = page.getByRole('button', { name: 'Continue with Google' });
    this.forgotPasswordLink = page.getByRole('link', { name: 'Forgot password?' });
    this.signupLink = page.getByRole('link', { name: 'Create free account' });
  }

  async goto() {
    await this.page.goto('/login');
  }

  async login(email: string, password: string, { remember = false } = {}) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    if (remember) await this.rememberMe.check();
    await this.loginButton.click();
  }
}
