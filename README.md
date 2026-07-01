# Evidence/

This folder is populated automatically when you run the Playwright test suite.

## How to Generate Evidence

```bash
# 1. Start the backend (from /backend/)
mvn spring-boot:run

# 2. Start the frontend (from /frontend/)
npm run dev

# 3. Install Playwright browsers (one-time, from /Automation/)
npx playwright install chromium

# 4. Run all tests (from /Automation/)
npx playwright test
```

## What Gets Generated Here

After a full test run you will find:

```
Evidence/
├── playwright-report/          ← Full HTML report (open index.html in browser)
│   ├── index.html
│   └── ...
├── screenshots/                ← Captured on test failure (configured in playwright.config.js)
├── videos/                     ← Screen recordings retained on failure
└── traces/                     ← Playwright trace files for first-retry failures
                                   (open with: npx playwright show-trace <file>)
```

## Test Coverage

| File | Tests | Covers |
|------|-------|--------|
| `auth.register.spec.js` | TC-AUTO-01, TC-AUTO-02 | Successful registration, Duplicate email |
| `auth.login.spec.js` | TC-AUTO-03, TC-AUTO-04 | Successful login, Invalid password |
| `auth.dashboard.spec.js` | TC-AUTO-05, TC-AUTO-06, TC-AUTO-07 | Redirect without JWT, Dashboard content, Logout |
| `auth.validation.spec.js` | TC-AUTO-08 to TC-AUTO-12 | Field validation errors, Direct API 401 |

**Total automated scenarios: 12** (exceeds the 5 required by the spec)

## Manual Evidence

For manual test cases (TC-001 through TC-025), collect evidence by:
- Taking browser screenshots at each key step
- Saving Postman/curl responses as `.json` files into this folder
- Naming screenshots as: `TC-XXX-step-N.png`
