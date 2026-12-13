# How the tests work: pages, fixtures and specs

The test code is split into three folders. Each one has a single job.

| Folder | Role | Answers |
| --- | --- | --- |
| `tests/pages/` | The map | Where is it on the page? |
| `tests/fixtures/` | The helper | Who prepares it for the test? |
| `tests/public/`, `tests/app/` (specs) | The checklist | What should happen? |

## 1. Pages: the map

A page file describes one page of the website: where things are and how to open it. It does not test anything.

### In simple words: nicknames

A page file gives **nicknames** to the things on a web page, so tests can use a short, clear name instead of the instructions for finding them.

Think of the contacts on your phone. Without contacts, you would type a full phone number every time you call someone:

```
Call 0917-555-1234
```

With contacts, you save the number once under a name:

```
Mom = 0917-555-1234
Call Mom
```

If Mom changes her number, you update the contact once and every "Call Mom" still works.

**The page file is the contacts list for a web page.**

**Without a page file**, each test spells out how to find the email box:

```ts
test('email box shows', async ({ page }) => {
  await page.goto('/forgot-password');
  await expect(page.getByPlaceholder('you@company.com')).toBeVisible();
});

test('can type email', async ({ page }) => {
  await page.goto('/forgot-password');
  await page.getByPlaceholder('you@company.com').fill('a@b.com');
});
```

`getByPlaceholder('you@company.com')` is repeated. If the website changes the placeholder, you have to fix every test.

**With a page file**, you save it once:

```ts
// forgot-password.page.ts
this.emailInput = page.getByPlaceholder('you@company.com'); // email box = this nickname
```

Then tests use the nickname:

```ts
await expect(forgotPasswordPage.emailInput).toBeVisible();
await forgotPasswordPage.emailInput.fill('a@b.com');
```

If the placeholder changes, you fix one line in the page file and every test still works.

**In one sentence:** the page file is where you write down once how to find each thing on a page, so the tests can just say `emailInput` or `sendButton` and stay short and easy to read.

### The real file

[`tests/pages/forgot-password.page.ts`](../tests/pages/forgot-password.page.ts):

```ts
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
    await this.page.goto('/forgot-password');
  }
}
```

In plain words:

- The email box is the field with placeholder "you@company.com".
- The send button is the button called "Send reset link".
- The back link is the link called "Back to login".
- To open the page, go to `/forgot-password`.

Each of these is a **Locator**: a saved description of how to find an element. Playwright looks for the element only when a test uses it, and waits until it is ready.

## 2. Fixtures: the helper

The fixture file prepares things and hands them to each test, so the test does not have to build them itself.

[`tests/fixtures/index.ts`](../tests/fixtures/index.ts):

```ts
export const test = base.extend<Fixtures>({
  forgotPasswordPage: async ({ page }, use) => use(new ForgotPasswordPage(page)),
  // ...
});
```

When a test asks for `forgotPasswordPage`, the helper:

1. opens a fresh browser tab (`page`)
2. builds the map: `new ForgotPasswordPage(page)`
3. hands it to the test
4. closes everything when the test ends

Every test gets its own fresh copy, so tests do not affect each other.

This file also provides:

- `loginPage`, `signupPage`, `sidebar`: the other page objects
- `blockWrites`: blocks every request that would save data (POST, PUT, DELETE), so the signup tests can never create a real account
- `credentials`: the test account from `.env.test`; `credentials.present` is used to skip logged-in tests when it is empty

Because of this, spec files import `test` from the fixtures folder, not from `@playwright/test`:

```ts
import { test, expect } from '../fixtures';
```

## 3. Specs: the checklist

A spec file holds the actual tests: what to do and what should happen. It does not know how to find elements (the map does) and does not build anything (the helper does).

[`tests/public/forgot-password.spec.ts`](../tests/public/forgot-password.spec.ts):

```ts
test.describe('Forgot password page', () => {
  test.beforeEach(async ({ forgotPasswordPage }) => {
    await forgotPasswordPage.goto();
  });

  test('renders email field and send button', async ({ forgotPasswordPage }) => {
    await expect(forgotPasswordPage.heading).toBeVisible();
    await expect(forgotPasswordPage.emailInput).toBeVisible();
    await expect(forgotPasswordPage.sendButton).toBeVisible();
  });
});
```

## Step by step: one test

What happens when "renders email field and send button" runs:

| Step | Who | What happens |
| --- | --- | --- |
| 1 | Spec | The test asks for `forgotPasswordPage`. |
| 2 | Fixture | The helper opens a tab, builds the map and hands it over. |
| 3 | Spec | `beforeEach` calls `forgotPasswordPage.goto()`. |
| 4 | Page | The map knows the address, so the browser opens `/forgot-password`. |
| 5 | Spec | The test checks `forgotPasswordPage.emailInput` is visible. |
| 6 | Page | The map says the email box is the field with placeholder "you@company.com". |
| 7 | Playwright | Finds that field on screen and checks it is visible. Pass or fail. |
| 8 | Fixture | The test is done, so the tab is closed and cleaned up. |

## Why split it this way

If the website changes something, such as the email placeholder, you fix **one line** in the page file. Every test that uses `emailInput` keeps working, and no spec needs to change.

## Adding a new test

1. **New page?** Add a page file in `tests/pages/` with its Locators and a `goto()` method.
2. **Register it** in `tests/fixtures/index.ts`: add it to the `Fixtures` type and to `base.extend`.
3. **Write the spec:**
   - logged-out pages go in `tests/public/` as a new `*.spec.ts` file
   - logged-in pages go inside `tests/app/app-flow.spec.ts`, before the Logout block, because that file runs top to bottom and logout must stay last
4. Import `test` and `expect` from `../fixtures` and ask for your page object in the test parameters.
