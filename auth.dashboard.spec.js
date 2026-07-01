// auth.dashboard.spec.js
// TC-AUTO-05: Access /dashboard without login → redirect to /login
// TC-AUTO-06: Access /dashboard with valid JWT → shows user info
// TC-AUTO-07: Logout clears token and re-blocks /dashboard

const { test, expect } = require("@playwright/test");
const { uniqueEmail, VALID_PASSWORD, fillLoginForm, apiRegister } = require("./helpers");

// ── TC-AUTO-05 ──────────────────────────────────────────────────────────────
test("TC-AUTO-05: Navigating to /dashboard without a JWT redirects to /login", async ({ page }) => {
  // Ensure there is absolutely no token in localStorage
  await page.goto("http://localhost:3000");
  await page.evaluate(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("userEmail");
  });

  // Navigate directly to the protected route
  await page.goto("http://localhost:3000/dashboard");

  // React Router's ProtectedRoute component should immediately redirect
  await expect(page).toHaveURL(/\/login/, { timeout: 5_000 });

  // Dashboard content must NOT be present
  await expect(page.locator(".dashboard-card")).not.toBeVisible();
});

// ── TC-AUTO-06 ──────────────────────────────────────────────────────────────
test("TC-AUTO-06: Dashboard shows logged-in user email and route name after login", async ({ page, request }) => {
  const email = uniqueEmail("dashboard_user");

  await apiRegister(request, { name: "Dash User", email, password: VALID_PASSWORD });

  await fillLoginForm(page, { email, password: VALID_PASSWORD });
  await expect(page).toHaveURL(/\/dashboard/, { timeout: 8_000 });

  // Per spec: "Shows logged-in user email and route name"
  const card = page.locator(".dashboard-card");
  await expect(card).toContainText(email);
  await expect(card).toContainText("/dashboard");
});

// ── TC-AUTO-07 ──────────────────────────────────────────────────────────────
test("TC-AUTO-07: After logout, /dashboard is no longer accessible", async ({ page, request }) => {
  const email = uniqueEmail("logout_user");

  await apiRegister(request, { name: "Logout User", email, password: VALID_PASSWORD });
  await fillLoginForm(page, { email, password: VALID_PASSWORD });
  await expect(page).toHaveURL(/\/dashboard/, { timeout: 8_000 });

  // Click Logout button on the dashboard
  await page.click(".dashboard-header button");

  // Should redirect to /login
  await expect(page).toHaveURL(/\/login/, { timeout: 5_000 });

  // Token must be cleared
  const token = await page.evaluate(() => localStorage.getItem("token"));
  expect(token).toBeNull();

  // Trying to go back to dashboard now redirects again
  await page.goto("http://localhost:3000/dashboard");
  await expect(page).toHaveURL(/\/login/, { timeout: 5_000 });
});
