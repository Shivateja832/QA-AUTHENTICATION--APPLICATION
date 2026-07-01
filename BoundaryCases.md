# Boundary Test Cases — User Authentication & Authorization (JWT)

**Application Under Test:** QA Auth App  
**Purpose:** Exhaustive boundary and edge-value analysis for all validated fields  
**Technique:** Equivalence Partitioning + Boundary Value Analysis (BVA)

---

## 1. Name Field — Length Boundaries (Min: 5, Max: 24)

| BTC ID | Input Length | Sample Value | Expected Result | Reason |
|--------|-------------|--------------|-----------------|--------|
| BTC-N01 | 0 (empty) | `` | **FAIL** — 400 | Required field |
| BTC-N02 | 1 | `A` | **FAIL** — 400 | Below minimum |
| BTC-N03 | 4 | `Shiv` | **FAIL** — 400 | One below minimum (4 < 5) |
| BTC-N04 | 5 | `Shiva` | **PASS** — 201 | Exactly at minimum boundary |
| BTC-N05 | 6 | `Shivaa` | **PASS** — 201 | Just above minimum |
| BTC-N06 | 14 | `Shiva Koniki12` | **PASS** — 201 | Mid-range |
| BTC-N07 | 23 | `AlexanderJohnsonWilli` | **PASS** — 201 | One below maximum |
| BTC-N08 | 24 | `AlexanderJohnsonWillia` | **PASS** — 201 | Exactly at maximum boundary |
| BTC-N09 | 25 | `AlexanderJohnsonWilliam` | **FAIL** — 400 | One above maximum (25 > 24) |
| BTC-N10 | 50 | (50-char string) | **FAIL** — 400 | Far above maximum |

**Key boundaries:** FAIL at 4, PASS at 5 ✓ / PASS at 24, FAIL at 25 ✓

---

## 2. Password Field — Length Boundary (Min: 12, Must have letters + numbers)

| BTC ID | Input Length | Sample Value | Expected Result | Reason |
|--------|-------------|--------------|-----------------|--------|
| BTC-P01 | 0 (empty) | `` | **FAIL** — 400 | Required |
| BTC-P02 | 6 | `Pass1` | **FAIL** — 400 | Far below minimum |
| BTC-P03 | 11 | `Password1ab` | **FAIL** — 400 | One below minimum (11 < 12) |
| BTC-P04 | 12 | `Password1abc` | **PASS** — 201 | Exactly at minimum boundary |
| BTC-P05 | 13 | `Password1abcd` | **PASS** — 201 | Just above minimum |
| BTC-P06 | 64 | (64-char mixed) | **PASS** — 201 | Long but valid |
| BTC-P07 | 12, no digits | `PasswordOnly` | **FAIL** — 400 | Meets length but missing digit |
| BTC-P08 | 12, no letters | `123456789012` | **FAIL** — 400 | Meets length but missing letter |
| BTC-P09 | 12, spaces only | `            ` | **FAIL** — 400 | All whitespace, no letters/digits |
| BTC-P10 | 12, special chars + letter+digit | `P@ssw0rd!#$%` | **PASS** — 201 | Special chars OK as long as letter+digit present |

**Key boundary:** FAIL at 11, PASS at 12 ✓

---

## 3. Email Field — Format and Edge Cases

| BTC ID | Input | Expected Result | Reason |
|--------|-------|-----------------|--------|
| BTC-E01 | `user@example.com` | **PASS** | Standard valid email |
| BTC-E02 | `USER@EXAMPLE.COM` | **PASS** (stored as lowercase) | Uppercase normalized to lowercase |
| BTC-E03 | `User@Example.Com` | **PASS** (stored as `user@example.com`) | Mixed case normalized |
| BTC-E04 | `user@example.com` (with leading space) | **PASS** (trimmed) | Trimmed by backend before validation |
| BTC-E05 | `user@example.com` (with trailing space) | **PASS** (trimmed) | Trimmed by backend |
| BTC-E06 | `notanemail` | **FAIL** — 400 | Missing @ and domain |
| BTC-E07 | `user@` | **FAIL** — 400 | Missing domain |
| BTC-E08 | `@example.com` | **FAIL** — 400 | Missing local part |
| BTC-E09 | `user@.com` | **FAIL** — 400 | Missing domain label |
| BTC-E10 | `user@@example.com` | **FAIL** — 400 | Double @ symbol |
| BTC-E11 | `user+tag@example.com` | **PASS** | Plus-tagging is valid per RFC 5321 |
| BTC-E12 | `a@b.co` | **PASS** | Shortest realistic valid email |
| BTC-E13 | 254-char email (at limit) | **PASS** | At RFC 5321 maximum |
| BTC-E14 | 255-char email (over limit) | **FAIL** — 400 | Exceeds RFC max; backend @Size(max=254) |
| BTC-E15 | `user@example.c` | **PASS** | Single-char TLD (uncommon but valid format) |
| BTC-E16 | `"user name"@example.com` | **FAIL** — 400 | Quoted local part not supported by validator |

---

## 4. Rate Limit Boundary (10 attempts/hour/IP)

| BTC ID | Attempt # | Expected Result | Reason |
|--------|-----------|-----------------|--------|
| BTC-R01 | 1st attempt | Processed (201/400/409) | Within limit |
| BTC-R02 | 5th attempt | Processed (201/400/409) | Within limit |
| BTC-R03 | 9th attempt | Processed (201/400/409) | Within limit |
| BTC-R04 | 10th attempt | Processed (201/400/409) | Exactly at limit — bucket not yet empty |
| BTC-R05 | 11th attempt | **FAIL** — 429 Too Many Requests | One over limit — bucket exhausted |
| BTC-R06 | 12th–Nth attempt (same hour) | **FAIL** — 429 | All subsequent attempts blocked |
| BTC-R07 | After 1-hour reset | Processed again (201/400/409) | Bucket refills after 1 hour |

**Key boundary:** 10th → still processed, 11th → 429 ✓

---

## 5. Confirm Password — Cross-Field Edge Cases

| BTC ID | Password | Confirm Password | Expected Result | Reason |
|--------|----------|-----------------|-----------------|--------|
| BTC-CP01 | `Pass1234abcd` | `Pass1234abcd` | **PASS** | Exact match |
| BTC-CP02 | `Pass1234abcd` | `pass1234abcd` | **FAIL** — 400 | Case difference — passwords are case-sensitive |
| BTC-CP03 | `Pass1234abcd` | `Pass1234abcd ` | **FAIL** — 400 | Trailing space makes them different |
| BTC-CP04 | `Pass1234abcd` | `` (empty) | **FAIL** — 400 | Confirm password required |
| BTC-CP05 | `Pass1234abcd` | `Pass1234abcD` | **FAIL** — 400 | Last char different case |

---

## 6. JWT Token Boundaries

| BTC ID | Scenario | Expected Result | Reason |
|--------|----------|-----------------|--------|
| BTC-J01 | Valid token, within expiry | Dashboard accessible — 200 | Token valid |
| BTC-J02 | Token with 1 second left | Dashboard accessible — 200 | Still within expiry |
| BTC-J03 | Token expired 1 second ago | 401 Unauthorized | Past expiry |
| BTC-J04 | Empty Authorization header | 401 Unauthorized | No token provided |
| BTC-J05 | `Bearer ` (no token after Bearer) | 401 Unauthorized | Malformed header |
| BTC-J06 | Random string (not JWT) | 401 Unauthorized | Signature validation fails |
| BTC-J07 | JWT signed with different secret | 401 Unauthorized | Invalid signature |
| BTC-J08 | Token from a deleted user | 401 Unauthorized | User no longer exists in DB |
