import { type Locator, type Page } from '@playwright/test';

/**
 * 📘 GUIDE – tests/pages/<name>.page.ts  (one file per page of the app)
 *
 * WHAT THIS FILE IS
 *   A "page object": the map of one page. It says WHERE things are and HOW to
 *   open the page. It never checks anything (no `expect` here, that is the
 *   spec's job). Start with this file: it is the simplest page object.
 *
 * WHAT TO PUT HERE
 *   1. One `readonly` field per element your tests use (inputs, buttons, links, headings).
 *   2. A constructor that assigns each field a Locator (how to find it).
 *   3. A `goto()` method that opens the page.
 *   4. Optional: methods for actions you repeat, like `login()` in login.page.ts.
 *
 * NAMING
 *   File: forgot-password.page.ts   Class: ForgotPasswordPage
 *   Fields say what the thing is + what kind: emailInput, sendButton, backToLoginLink.
 *
 * CHOOSING A LOCATOR (best first)
 *   page.getByRole('button', { name: 'Send reset link' })   buttons, links, checkboxes, headings
 *   page.getByLabel('Email address')                        inputs with a <label>
 *   page.getByPlaceholder('you@company.com')                inputs with placeholder text
 *   page.getByText('Forgot password', { exact: true })      plain text
 *   page.locator('css selector')                            last resort
 *   Not sure? Run `npm run codegen`, or "Pick locator" in `npm run test:ui`.
 *
 * Docs: https://playwright.dev/docs/pom · https://playwright.dev/docs/locators
 */
export class ForgotPasswordPage {
  readonly heading: Locator;
  readonly emailInput: Locator;
  readonly sendButton: Locator;
  readonly backToLoginLink: Locator;

  constructor(readonly page: Page) {
    this.heading = page.getByText('Forgot password', { exact: true });
    this.emailInput = page.getByPlaceholder('you@company.com');
    this.sendButton = page.getByRole('button', { name: 'Send reset link' });
    this.backToLoginLink = page.getByRole('link', { name: 'Back to login' });
  }

  async goto() {
    // Relative path: Playwright adds `baseURL` from playwright.config.ts.
    await this.page.goto('/forgot-password');
  }
}
