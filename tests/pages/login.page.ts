import { type Locator, type Page } from '@playwright/test';

/**
 * 📘 GUIDE – page object with an ACTION METHOD
 *
 * Same pattern as forgot-password.page.ts, plus a `login()` method.
 *
 * WHEN TO ADD A METHOD
 *   When several tests repeat the same steps. Here, "fill email, fill password,
 *   maybe tick remember me, click login" is used by login.spec.ts AND by
 *   auth.setup.ts, so it lives here once. A method only DOES things; the test
 *   that calls it checks the result.
 *
 * TRICKS USED IN THIS FILE
 *   - { exact: true } on getByLabel('Password') so it does not also match
 *     other labels that contain the word "Password".
 *   - The submit button's text changes while loading, so it is found by its
 *     type instead of its name (see comment below). Prefer stable locators.
 */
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

  /** Fills the form and submits it. Options go in an object so calls stay readable: login(e, p, { remember: true }). */
  async login(email: string, password: string, { remember = false } = {}) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    if (remember) await this.rememberMe.check();
    await this.loginButton.click();
  }
}
