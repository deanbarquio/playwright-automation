/**
 * 📘 GUIDE – tests/constants.ts
 *
 * WHAT THIS FILE IS
 *   Values that more than one file needs, written once.
 *
 * WHAT TO PUT HERE
 *   - file paths (like the saved login session below)
 *   - fixed test data reused across specs (e.g. a list of routes, a product name)
 *   - shared timeouts
 *
 * WHAT NOT TO PUT HERE
 *   - locators            → tests/pages/
 *   - passwords / emails  → .env.test (never commit them)
 */

/** Saved logged-in session, written by auth.setup.ts and read by the `app` project. Git-ignored. */
export const AUTH_FILE = 'playwright/.auth/user.json';
