// auth.validation.spec.js
// TC-AUTO-08:  Name too short (4 chars) — blocked by UI
// TC-AUTO-09:  Password shorter than 12 chars — blocked by UI
// TC-AUTO-10:  Passwords don't match — blocked by UI
// TC-AUTO-11:  Invalid email format — blocked by UI
// TC-AUTO-12:  Direct API call without JWT returns 401

const { test, expect } = require("@playwright/test");
const { uniqueEmail, fillRegisterForm, API_BASE } = require("./helpers");

// ── TC-AUTO-08 ──────────────────────────────────────────────────────────────
test("TC-AUTO-08: Name with 4 characters (below minimum) shows validation error", async ({ page }) => {
  await fillRegisterForm(page, {
    name: "Alex",                    // 4 chars — below min of 5
    email: uniqueEmail("shortname"),
    password: "Pass1234abcd",
    confirmPassword: "Pass1234abcd",
  });

  const nameError = page.locator("#name-error");
  await expect(nameError).toBeVisible({ timeout: 5_000 });
  await expect(nameError).toContainText(/5 and 24 characters/i);

  // No navigation away from /register
  await expect(page).toHaveURL(/\/register/);
});

// ── TC-AUTO-09 ──────────────────────────────────────────────────────────────
test("TC-AUTO-09: Password with 11 characters (below minimum) shows validation error", async ({ page }) => {
  await fillRegisterForm(page, {
    name: "ValidName",
    email: uniqueEmail("shortpass"),
    password: "Short1abcd",          // 10 chars — below min of 12
    confirmPassword: "Short1abcd",
  });

  const pwError = page.locator("#password-error");
  await expect(pwError).toBeVisible({ timeout: 5_000 });
  await expect(pwError).toContainText(/12 characters/i);

  await expect(page).toHaveURL(/\/register/);
});

// ── TC-AUTO-10 ──────────────────────────────────────────────────────────────
test("TC-AUTO-10: Mismatched passwords show confirm password error", async ({ page }) => {
  await fillRegisterForm(page, {
    name: "ValidName",
    email: uniqueEmail("mismatch"),
    password: "Pass1234abcd",
    confirmPassword: "Different5678",  // does not match
  });

  const confirmError = page.locator("#confirmPassword-error");
  await expect(confirmError).toBeVisible({ timeout: 5_000 });
  await expect(confirmError).toContainText(/do not match/i);

  await expect(page).toHaveURL(/\/register/);
});

// ── TC-AUTO-11 ──────────────────────────────────────────────────────────────
test("TC-AUTO-11: Invalid email format shows email validation error", async ({ page }) => {
  await fillRegisterForm(page, {
    name: "ValidName",
    email: "notanemail",
    password: "Pass1234abcd",
    confirmPassword: "Pass1234abcd",
  });

  const emailError = page.locator("#email-error");
  await expect(emailError).toBeVisible({ timeout: 5_000 });
  await expect(emailError).toContainText(/valid email/i);

  await expect(page).toHaveURL(/\/register/);
});

// ── TC-AUTO-12 ──────────────────────────────────────────────────────────────
test("TC-AUTO-12: Direct GET /api/dashboard without JWT returns 401", async ({ request }) => {
  const response = await request.get(`${API_BASE}/dashboard`);

  expect(response.status()).toBe(401);

  const body = await response.json();
  expect(body.success).toBe(false);
  expect(body.message).toMatch(/unauthorized/i);
});
