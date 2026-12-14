import { type Locator, type Page } from '@playwright/test';

/**
 * 📘 GUIDE – tests/pages/<name>.component.ts  (a part shared by many pages)
 *
 * WHAT THIS FILE IS
 *   A "component object": like a page object, but for something that appears
 *   on many pages (sidebar, header, menu, modal). It has no goto(): a test
 *   opens a page first, then uses the component.
 *
 * WHAT TO PUT HERE
 *   - Locators for the component's elements.
 *   - For many similar elements (like nav links), one method that takes the
 *     text, instead of one field each: sidebar.link('My Projects').
 *   - A data list next to it (COMPANY_NAV below) that specs can loop over to
 *     generate one test per item.
 *
 * Sidebar shown to a logged-in Company account.
 */
export class Sidebar {
  constructor(readonly page: Page) {}

  link(name: string): Locator {
    return this.page.getByRole('link', { name, exact: true });
  }

  get logout(): Locator {
    return this.page.getByRole('link', { name: 'Log out' });
  }
}

/**
 * Sidebar label to route, for a Company account.
 * `path` is a regular expression; `$` means "the URL ends here".
 * Add an entry here and app-flow.spec.ts gets a new navigation test for free.
 */
export const COMPANY_NAV: ReadonlyArray<{ label: string; path: RegExp }> = [
  { label: 'My Employees', path: /\/users$/ },
  { label: 'My Projects', path: /\/projects$/ },
  { label: 'Salary', path: /\/salary$/ },
  { label: 'Payment Information', path: /\/billing$/ },
];
