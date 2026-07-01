# Assumptions — QA Auth Assignment

**Prepared by:** QA Intern  
**Feature:** User Authentication & Authorization (JWT)

---

## Environment Setup

- The backend Spring Boot application runs on `http://localhost:8080` and the React frontend runs on `http://localhost:3000`. Both must be running simultaneously for end-to-end tests to pass.
- The backend uses an H2 in-memory database by default. This means the user table is wiped clean every time the backend restarts. Automation tests that depend on previously registered users (e.g. duplicate-email tests, login tests) must therefore create any prerequisite data as part of the test setup step rather than relying on data seeded outside the test.
- CORS is configured to allow requests only from `http://localhost:3000`. Any test sending requests from a different origin (e.g. Postman, a test runner running on a different port) must call the backend directly on port 8080, bypassing the frontend proxy.
- Rate-limiting buckets are stored in memory and are shared across the process, not per-thread. Running Playwright tests in parallel from a single machine means all tests share the same IP-based bucket. The automation suite runs tests sequentially by default to avoid triggering the 429 unintentionally.

## JWT Behavior

- JWT tokens are generated using the HMAC-SHA256 (HS256) algorithm and signed with a secret key defined in `application.yml`. Any token signed with a different secret, or with the payload tampered post-signing, will fail signature verification and the backend will return 401.
- The frontend stores the JWT in `localStorage` under the key `token`. Clearing localStorage (e.g. via browser DevTools or the app's Logout button) immediately invalidates the client-side session and the ProtectedRoute component will redirect to `/login` on the next navigation.
- The backend does not maintain a token blacklist. Logging out only removes the token from the client. If an attacker captures the token before logout, it remains technically valid until it naturally expires. This is an accepted trade-off for stateless JWT design and is flagged here as a known limitation.

## Token Expiration

- The default token lifetime is 1 hour (3,600,000 ms), configured in `application.yml` under `app.jwt.expiration-ms`. Tests verifying token expiry behavior either (a) manually craft an already-expired JWT with a past `exp` claim, or (b) temporarily override the expiration value in a test-specific application properties file, rather than actually waiting 60 minutes.
- Once a token expires, the next request to any protected endpoint returns HTTP 401. The frontend's Axios response interceptor catches 401 responses, clears localStorage, and the ProtectedRoute redirects the user to `/login`.

## Validation Rules

- All validation rules tested here are taken directly from the assignment specification. Where the spec is silent on a detail (e.g. whether spaces are allowed inside a name, or the exact behavior of a 254-character email), behavior is assumed to follow RFC 5321 for email and standard Jakarta Bean Validation semantics for other fields.
- Client-side validation in the React form mirrors backend validation intentionally, so that obvious errors are caught before the network call. However, the backend always validates independently. Tests must cover both layers: UI validation (by interacting through the browser) and direct API validation (by sending raw HTTP requests that bypass the UI).
- The spec states email must be "unique (converted to lowercase)". This is interpreted as: the backend normalizes the email to lowercase before both saving and querying, so `User@Example.COM` and `user@example.com` are treated as the same address.
