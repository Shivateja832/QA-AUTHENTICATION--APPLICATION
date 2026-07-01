// auth.register.spec.js
// TC-AUTO-01: Successful user registration
// TC-AUTO-02: Registration with duplicate email

const { test, expect } = require("@playwright/test");
const { uniqueEmail, VALID_PASSWORD, fillRegisterForm, apiRegister } = require("./helpers");

// ── TC-AUTO-01 ──────────────────────────────────────────────────────────────
test("TC-AUTO-01: Successful user registration with valid inputs", async ({ page }) => {
  const email = uniqueEmail("register_valid");

  await fillRegisterForm(page, {
    name: "Shiva Koniki",
    email,
    password: VALID_PASSWORD,
    confirmPassword: VALID_PASSWORD,
  });

  // Expect success alert to appear
  const successAlert = page.locator(".alert-success");
  await expect(successAlert).toBeVisible({ timeout: 8_000 });
  await expect(successAlert).toContainText("Registration successful");

  // After a short delay the app redirects to /login
  await expect(page).toHaveURL(/\/login/, { timeout: 5_000 });
});

// ── TC-AUTO-02 ──────────────────────────────────────────────────────────────
test("TC-AUTO-02: Registration with duplicate email returns 409 error", async ({ page, request }) => {
  const email = uniqueEmail("duplicate");

  // Step 1: Register the user the first time via API (fast setup)
  const setupResponse = await apiRegister(request, {
    name: "First User",
    email,
    password: VALID_PASSWORD,
  });
  expect(setupResponse.status()).toBe(201);

  // Step 2: Try to register the same email through the UI
  await fillRegisterForm(page, {
    name: "Second User",
    email,  // same email — should conflict
    password: VALID_PASSWORD,
    confirmPassword: VALID_PASSWORD,
  });

  // Expect 409 Conflict error message on the UI
  const errorAlert = page.locator(".alert-error");
  await expect(errorAlert).toBeVisible({ timeout: 8_000 });
  await expect(errorAlert).toContainText(/already exists/i);

  // URL must stay on /register — no redirect on failure
  await expect(page).toHaveURL(/\/register/);
});
