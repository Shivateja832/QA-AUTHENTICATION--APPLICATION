# Manual Test Cases — User Authentication & Authorization (JWT)

**Application Under Test:** QA Auth App  
**Frontend:** React.js (Vite) — `http://localhost:3000`  
**Backend:** Spring Boot — `http://localhost:8080`  
**Prepared by:** QA Intern  
**Total Test Cases:** 25

---

## TC-001 — Successful User Registration

| Field | Detail |
|-------|--------|
| **Title** | Register a new user with all valid inputs |
| **Preconditions** | App is running; email `john.doe@example.com` is not registered |
| **Priority** | High |
| **Test Data** | Name: `John Doe`, Email: `john.doe@example.com`, Password: `Pass1234abcd`, Confirm: `Pass1234abcd` |
| **Steps** | 1. Navigate to `/register` 2. Enter valid Name, Email, Password, Confirm Password 3. Click **Register** |
| **Expected Result** | HTTP 201 Created; success message shown on UI; user redirected to `/login` |

---

## TC-002 — Successful Login and Dashboard Access

| Field | Detail |
|-------|--------|
| **Title** | Log in with valid credentials and land on Dashboard |
| **Preconditions** | User `john.doe@example.com` / `Pass1234abcd` is registered |
| **Priority** | High |
| **Test Data** | Email: `john.doe@example.com`, Password: `Pass1234abcd` |
| **Steps** | 1. Navigate to `/login` 2. Enter valid email and password 3. Click **Login** |
| **Expected Result** | HTTP 200 OK; JWT token stored in localStorage; user redirected to `/dashboard`; dashboard shows the logged-in email and route name `/dashboard` |

---

## TC-003 — Dashboard Shows Correct User Info

| Field | Detail |
|-------|--------|
| **Title** | Dashboard displays logged-in user's email and route name |
| **Preconditions** | User is logged in (valid JWT in localStorage) |
| **Priority** | High |
| **Test Data** | Logged-in email: `john.doe@example.com` |
| **Steps** | 1. Log in successfully 2. Observe the `/dashboard` page content |
| **Expected Result** | Page shows `john.doe@example.com` and route name `/dashboard` |

---

## TC-004 — Registration Fails with Short Name (4 chars)

| Field | Detail |
|-------|--------|
| **Title** | Name below minimum length is rejected |
| **Preconditions** | App is running |
| **Priority** | High |
| **Test Data** | Name: `Alex`, Email: `alex@example.com`, Password: `Pass1234abcd`, Confirm: `Pass1234abcd` |
| **Steps** | 1. Navigate to `/register` 2. Enter Name as `Alex` (4 chars) 3. Fill remaining fields validly 4. Click **Register** |
| **Expected Result** | HTTP 400 Bad Request; error message "Name must be between 5 and 24 characters"; registration blocked |

---

## TC-005 — Registration Fails with Name Too Long (25 chars)

| Field | Detail |
|-------|--------|
| **Title** | Name above maximum length is rejected |
| **Preconditions** | App is running |
| **Priority** | High |
| **Test Data** | Name: `AlexanderJohnsonWilliamsX` (25 chars), valid email, valid password |
| **Steps** | 1. Navigate to `/register` 2. Enter Name as 25-character string 3. Fill remaining fields validly 4. Click **Register** |
| **Expected Result** | HTTP 400 Bad Request; error message "Name must be between 5 and 24 characters" |

---

## TC-006 — Registration Fails with Invalid Email Format

| Field | Detail |
|-------|--------|
| **Title** | Malformed email is rejected at both UI and backend |
| **Preconditions** | App is running |
| **Priority** | High |
| **Test Data** | Name: `TestUser`, Email: `notanemail`, Password: `Pass1234abcd`, Confirm: `Pass1234abcd` |
| **Steps** | 1. Navigate to `/register` 2. Enter email as `notanemail` 3. Fill remaining fields validly 4. Click **Register** |
| **Expected Result** | UI shows inline validation error "Enter a valid email address"; backend returns HTTP 400 if bypassed |

---

## TC-007 — Registration Fails with Weak Password (no numbers)

| Field | Detail |
|-------|--------|
| **Title** | Password with only letters (no digits) is rejected |
| **Preconditions** | App is running |
| **Priority** | High |
| **Test Data** | Name: `TestUser`, Email: `test@example.com`, Password: `PasswordOnlyLetters`, Confirm: `PasswordOnlyLetters` |
| **Steps** | 1. Navigate to `/register` 2. Enter password containing only letters, no digits 3. Click **Register** |
| **Expected Result** | HTTP 400; error "Password must contain at least one letter and one number" |

---

## TC-008 — Registration Fails with Weak Password (no letters)

| Field | Detail |
|-------|--------|
| **Title** | Password with only numbers (no letters) is rejected |
| **Preconditions** | App is running |
| **Priority** | High |
| **Test Data** | Name: `TestUser`, Email: `test@example.com`, Password: `123456789012`, Confirm: `123456789012` |
| **Steps** | 1. Navigate to `/register` 2. Enter all-numeric password 3. Click **Register** |
| **Expected Result** | HTTP 400; error "Password must contain at least one letter and one number" |

---

## TC-009 — Registration Fails when Passwords Don't Match

| Field | Detail |
|-------|--------|
| **Title** | Confirm Password mismatch is caught |
| **Preconditions** | App is running |
| **Priority** | High |
| **Test Data** | Name: `TestUser`, Email: `test@example.com`, Password: `Pass1234abcd`, Confirm: `DifferentPass1` |
| **Steps** | 1. Navigate to `/register` 2. Enter different values for Password and Confirm Password 3. Click **Register** |
| **Expected Result** | HTTP 400; error "Password and Confirm Password do not match" |

---

## TC-010 — Registration Fails with Duplicate Email

| Field | Detail |
|-------|--------|
| **Title** | Registering with an already-used email returns 409 Conflict |
| **Preconditions** | User `john.doe@example.com` is already registered |
| **Priority** | High |
| **Test Data** | Name: `Jane Doe`, Email: `john.doe@example.com`, Password: `Pass1234abcd`, Confirm: `Pass1234abcd` |
| **Steps** | 1. Navigate to `/register` 2. Enter the already-registered email 3. Click **Register** |
| **Expected Result** | HTTP 409 Conflict; error "An account with this email already exists" |

---

## TC-011 — Email is Normalized to Lowercase on Registration

| Field | Detail |
|-------|--------|
| **Title** | Email with uppercase letters is stored as lowercase |
| **Preconditions** | Email `UPPER@EXAMPLE.COM` is not yet registered |
| **Priority** | Medium |
| **Test Data** | Name: `UpperUser`, Email: `UPPER@EXAMPLE.COM`, Password: `Pass1234abcd`, Confirm: `Pass1234abcd` |
| **Steps** | 1. Register with all-uppercase email 2. Attempt login using `upper@example.com` (lowercase) |
| **Expected Result** | Registration succeeds (HTTP 201); login with lowercase version also succeeds (HTTP 200) |

---

## TC-012 — Login Fails with Wrong Password

| Field | Detail |
|-------|--------|
| **Title** | Incorrect password returns 401 Unauthorized |
| **Preconditions** | User `john.doe@example.com` is registered |
| **Priority** | High |
| **Test Data** | Email: `john.doe@example.com`, Password: `WrongPass9999` |
| **Steps** | 1. Navigate to `/login` 2. Enter correct email but wrong password 3. Click **Login** |
| **Expected Result** | HTTP 401 Unauthorized; error "Invalid email or password" |

---

## TC-013 — Login Fails with Unregistered Email

| Field | Detail |
|-------|--------|
| **Title** | Login with an email that has never been registered returns 401 |
| **Preconditions** | Email `ghost@example.com` does not exist in the database |
| **Priority** | High |
| **Test Data** | Email: `ghost@example.com`, Password: `Pass1234abcd` |
| **Steps** | 1. Navigate to `/login` 2. Enter unregistered email and any password 3. Click **Login** |
| **Expected Result** | HTTP 401 Unauthorized; error "Invalid email or password" (same message as wrong password — no user enumeration) |

---

## TC-014 — Access Dashboard Without JWT (Not Logged In)

| Field | Detail |
|-------|--------|
| **Title** | Unauthenticated access to /dashboard redirects to login |
| **Preconditions** | No token in localStorage (fresh session or logged out) |
| **Priority** | High |
| **Test Data** | None |
| **Steps** | 1. Clear localStorage 2. Navigate directly to `http://localhost:3000/dashboard` |
| **Expected Result** | React Router's ProtectedRoute redirects user to `/login`; no dashboard content is shown |

---

## TC-015 — Access Dashboard API Without JWT Returns 401

| Field | Detail |
|-------|--------|
| **Title** | Direct API call to /api/dashboard without Authorization header returns 401 |
| **Preconditions** | Backend is running |
| **Priority** | High |
| **Test Data** | GET `http://localhost:8080/api/dashboard` with no Authorization header |
| **Steps** | 1. Open Postman or curl 2. Send GET to `/api/dashboard` with no Authorization header |
| **Expected Result** | HTTP 401 Unauthorized with JSON body `{ "success": false, "message": "Unauthorized: valid JWT required..." }` |

---

## TC-016 — Access Dashboard with Expired JWT Returns 401

| Field | Detail |
|-------|--------|
| **Title** | Expired JWT token is rejected by the backend |
| **Preconditions** | A previously valid, now-expired JWT is available |
| **Priority** | High |
| **Test Data** | Authorization: `Bearer <expired_token>` |
| **Steps** | 1. Wait for token to expire (or manually craft an expired JWT) 2. Send GET `/api/dashboard` with the expired token |
| **Expected Result** | HTTP 401 Unauthorized; token rejected; frontend should redirect to login |

---

## TC-017 — Access Dashboard with Tampered JWT Returns 401

| Field | Detail |
|-------|--------|
| **Title** | Tampered/forged JWT is rejected |
| **Preconditions** | Backend is running |
| **Priority** | High |
| **Test Data** | A JWT with payload manually edited (e.g. change email claim in base64) |
| **Steps** | 1. Decode a valid JWT 2. Modify the payload (change email) 3. Re-encode without signing 4. Send GET `/api/dashboard` with the tampered token |
| **Expected Result** | HTTP 401 Unauthorized; signature verification fails |

---

## TC-018 — Rate Limiting: 11th Registration Attempt Returns 429

| Field | Detail |
|-------|--------|
| **Title** | More than 10 registration attempts per hour from same IP triggers 429 |
| **Preconditions** | Backend running; IP has made exactly 10 registration attempts in the current hour |
| **Priority** | High |
| **Test Data** | 11 POST requests to `/api/auth/register` from same IP within 1 hour |
| **Steps** | 1. Send 10 POST requests (valid or invalid) to `/api/auth/register` from one IP 2. Send the 11th request |
| **Expected Result** | First 10: processed normally (201/400/409 as appropriate); 11th: HTTP 429 Too Many Requests with message "Too many registration attempts from this IP. Please try again later." |

---

## TC-019 — Registration with All Empty Fields

| Field | Detail |
|-------|--------|
| **Title** | Submitting blank form is blocked |
| **Preconditions** | App is running |
| **Priority** | Medium |
| **Test Data** | All fields empty |
| **Steps** | 1. Navigate to `/register` 2. Leave all fields empty 3. Click **Register** |
| **Expected Result** | UI shows "Name is required", "Email is required", "Password is required", "Confirm password is required"; no API call is made |

---

## TC-020 — Registration with SQL Injection in Name Field

| Field | Detail |
|-------|--------|
| **Title** | SQL injection payload in Name field is safely handled |
| **Preconditions** | App is running |
| **Priority** | High |
| **Test Data** | Name: `' OR 1=1 --`, valid email, valid password |
| **Steps** | 1. Navigate to `/register` 2. Enter SQL injection string in Name field 3. Submit |
| **Expected Result** | Backend uses parameterized queries via JPA/Hibernate; request either succeeds with the literal string stored, or fails validation — but no SQL error or unintended data access occurs |

---

## TC-021 — Registration with XSS Payload in Name Field

| Field | Detail |
|-------|--------|
| **Title** | Script injection in Name field does not execute |
| **Preconditions** | App is running |
| **Priority** | High |
| **Test Data** | Name: `<script>alert('xss')</script>` (padded to 5+ chars), valid email, valid password |
| **Steps** | 1. Navigate to `/register` 2. Enter XSS string in Name field 3. Submit and then log in 4. Visit dashboard |
| **Expected Result** | Name is stored as a literal string; React's JSX escaping ensures no script executes when the name is rendered; no alert popup appears |

---

## TC-022 — Concurrent Duplicate Registration (Race Condition — Conceptual)

| Field | Detail |
|-------|--------|
| **Title** | Two simultaneous registration requests with the same email: only one should succeed |
| **Preconditions** | Email `race@example.com` is not registered |
| **Priority** | Medium |
| **Test Data** | Two concurrent POST requests to `/api/auth/register` with identical email `race@example.com` |
| **Steps** | 1. (Conceptual) Use a script/JMeter to fire two parallel registration requests for the same email simultaneously 2. Observe which responses are returned |
| **Expected Result** | One request gets HTTP 201 Created; the other gets HTTP 409 Conflict; database UNIQUE constraint on email prevents duplication |

---

## TC-023 — Login Passes with Email in Different Case

| Field | Detail |
|-------|--------|
| **Title** | Login email is case-insensitive |
| **Preconditions** | User registered with `john.doe@example.com` |
| **Priority** | Medium |
| **Test Data** | Email: `JOHN.DOE@EXAMPLE.COM`, Password: `Pass1234abcd` |
| **Steps** | 1. Navigate to `/login` 2. Enter email in uppercase 3. Submit |
| **Expected Result** | HTTP 200 OK; login succeeds because backend normalizes email to lowercase before lookup |

---

## TC-024 — Logout Clears Token and Blocks Dashboard

| Field | Detail |
|-------|--------|
| **Title** | After logout, the dashboard is no longer accessible |
| **Preconditions** | User is logged in and on the dashboard |
| **Priority** | High |
| **Test Data** | Logged-in session |
| **Steps** | 1. Click **Logout** on the dashboard 2. Observe redirect 3. Attempt to navigate back to `/dashboard` |
| **Expected Result** | Token removed from localStorage; user redirected to `/login`; attempting `/dashboard` again re-redirects to `/login` |

---

## TC-025 — Registration with Unicode / Special Characters in Name

| Field | Detail |
|-------|--------|
| **Title** | Unicode characters in Name field are safely stored |
| **Preconditions** | App is running |
| **Priority** | Low |
| **Test Data** | Name: `José García` (11 chars, within 5-24 range), valid email, valid password |
| **Steps** | 1. Navigate to `/register` 2. Enter name with accented/Unicode characters 3. Submit |
| **Expected Result** | HTTP 201 Created; name stored correctly; no encoding errors; login works after registration |
