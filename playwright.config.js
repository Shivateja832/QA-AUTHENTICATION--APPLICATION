// @ts-check
const { defineConfig, devices } = require("@playwright/test");

/**
 * Playwright configuration for QA Auth Assignment automation tests.
 *
 * Prerequisites before running:
 *   1. Start backend:  cd ../backend && mvn spring-boot:run
 *   2. Start frontend: cd ../frontend && npm run dev
 *   3. Run tests:      npx playwright test
 *
 * Install browsers once with: npx playwright install chromium
 */
module.exports = defineConfig({
  testDir: "./tests",
  timeout: 30_000,
  retries: 1,          // one automatic retry on flake
  workers: 1,          // run sequentially to avoid rate-limit collisions from same IP
  reporter: [
    ["list"],
    ["html", { outputFolder: "../Evidence/playwright-report", open: "never" }],
  ],

  use: {
    baseURL: "http://localhost:3000",
    headless: true,
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    trace: "on-first-retry",
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
