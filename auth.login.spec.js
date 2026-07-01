// auth.login.spec.js
// TC-AUTO-03: Successful login → JWT stored → redirected to /dashboard
// TC-AUTO-04: Login with invalid password → 401 error

const { test, expect } = require("@playwright/test");
const { uniqueEmail, VALID_PASSWORD, fillLoginForm, apiRegister } = require("./helpers");

// ── TC-AUTO-03 ──────────────────────────────────────────────────────────────
test("TC-AUTO-03: Successful login stores JWT and redirects to dashboard", async ({ page, request }) => {
  const email = uniqueEmail("login_valid");

  // Pre-create the user via API so we don't depend on prior UI test state
  const setup = await apiRegister(request, {
    name: "Login Tester",
    email,
    password: VALID_PASSWORD,
  });
  expect(setup.status()).toBe(201);

  // Login via UI
  await fillLoginForm(page, { email, password: VALID_PASSWORD });

  // Should land on dashboard
  await expect(page).toHaveURL(/\/dashboard/, { timeout: 8_000 });

  // Dashboard must show the logged-in email
  const bodyText = await page.locator(".dashboard-card").innerText();
  expect(bodyText).toContain(email);

  // JWT must be in localStorage
  const token = await page.evaluate(() => localStorage.getItem("token"));
  expect(token).toBeTruthy();
  // Very basic structure check: JWT has 3 dot-separated segments
  expect(token.split(".").length).toBe(3);
});

// ── TC-AUTO-04 ──────────────────────────────────────────────────────────────
test("TC-AUTO-04: Login with invalid password shows 401 error message", async ({ page, request }) => {
  const email = uniqueEmail("login_wrongpass");

  // Pre-create valid user
  const setup = await apiRegister(request, {
    name: "Wrong Pass User",
    email,
    password: VALID_PASSWORD,
  });
  expect(setup.status()).toBe(201);

  // Attempt login with correct email but wrong password
  await fillLoginForm(page, { email, password: "WrongPassword99" });

  // Error alert must appear with 401-appropriate message
  const errorAlert = page.locator(".alert-error");
  await expect(errorAlert).toBeVisible({ timeout: 8_000 });
  await expect(errorAlert).toContainText(/invalid email or password/i);

  // Must stay on /login, no redirect
  await expect(page).toHaveURL(/\/login/);

  // localStorage must NOT have a token
  const token = await page.evaluate(() => localStorage.getItem("token"));
  expect(token).toBeNull();
});
