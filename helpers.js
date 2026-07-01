// helpers.js — Shared utilities for all Playwright tests

const BASE_URL = "http://localhost:3000";
const API_BASE = "http://localhost:8080/api";

/**
 * Generate a unique email per test run so re-runs don't hit 409 conflicts
 * unless the test specifically needs a duplicate email scenario.
 */
function uniqueEmail(prefix = "user") {
  return `${prefix}_${Date.now()}@example.com`;
}

/** Standard valid registration payload */
const VALID_PASSWORD = "Pass1234abcd";

/**
 * Fills and submits the registration form.
 * @param {import('@playwright/test').Page} page
 * @param {{ name: string, email: string, password: string, confirmPassword: string }} data
 */
async function fillRegisterForm(page, { name, email, password, confirmPassword }) {
  await page.goto(`${BASE_URL}/register`);
  await page.fill("#name", name);
  await page.fill("#email", email);
  await page.fill("#password", password);
  await page.fill("#confirmPassword", confirmPassword);
  await page.click('button[type="submit"]');
}

/**
 * Fills and submits the login form.
 * @param {import('@playwright/test').Page} page
 * @param {{ email: string, password: string }} data
 */
async function fillLoginForm(page, { email, password }) {
  await page.goto(`${BASE_URL}/login`);
  await page.fill("#email", email);
  await page.fill("#password", password);
  await page.click('button[type="submit"]');
}

/**
 * Registers a user via direct API call (bypasses UI) — used as setup
 * in tests that need a pre-existing user without going through the browser form.
 * @param {import('@playwright/test').APIRequestContext} request
 * @param {{ name: string, email: string, password: string }} data
 */
async function apiRegister(request, { name, email, password }) {
  return request.post(`${API_BASE}/auth/register`, {
    data: { name, email, password, confirmPassword: password },
  });
}

module.exports = { uniqueEmail, VALID_PASSWORD, fillRegisterForm, fillLoginForm, apiRegister, BASE_URL, API_BASE };
