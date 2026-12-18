# Security Review and Configuration

## Repository handling

- `.env` and other environment files are excluded by the root `.gitignore`; `.env.example` contains placeholders only.
- Never add MongoDB URIs, Gemini keys, admin passwords, JWT secrets, tokens, or production user data to source, screenshots, or issues.
- Credentials were previously present in a local environment file and source-level admin/connection-test code. Source references were moved to environment variables before publication. Rotate database and Gemini credentials if the files were synced, backed up, shared, or otherwise exposed; removing a secret from the current source does not invalidate an existing credential.
- No Git history existed when this preparation began, so there was no prior project commit history to scan or rewrite.

## Findings that still need remediation before production

1. **Admin authorization:** `/admin/*` endpoints do not enforce authentication or role checks. A hidden admin page is not protection.
2. **Company authorization:** applicant lookup accepts a company email in the URL and does not verify a logged-in company owns the records.
3. **Application/profile ownership:** endpoints use client-supplied email values and do not consistently verify ownership.
4. **Legacy plaintext company passwords:** `Company.password` is compared directly in `routes/companyLogin.js`. Migrate records to hashes and remove plaintext support before using real accounts.
5. **Broad CORS:** `cors()` allows broad cross-origin access; configure an explicit origin allowlist for deployment.
6. **Request validation:** schemas and routes do not consistently validate email, role, ID, payload size, and field shape. Add server-side validation and rate limits.
7. **Sensitive fields:** user/admin query responses are not consistently projected to omit password hashes and private profile data.
8. **File data:** photos/resumes may be stored as base64/URL fields with no dedicated private file-storage/access-control layer.
9. **JWT routes:** `auth.js` uses `JWT_SECRET` but is not mounted. Do not assume bearer-token authorization is active.

## Password and key handling

The active `/signup` handler hashes user passwords with `bcryptjs` (10 rounds). Admin credentials are read from `ADMIN_USERNAME` and `ADMIN_PASSWORD`; the admin path does not use a password hash or issue a JWT. Hosted credentials should be high entropy and stored in a secret manager or local environment file, not committed.

## Before public release

- Rotate any credentials that may have been shared or synced while present in source/local files.
- Confirm `git status` and the staged-file list; verify `.env` is ignored and not staged.
- Review existing applicant/profile content and remove personal data from samples and screenshots.
- Address the authorization, plaintext-password, CORS, and response-sanitization findings before deployment with real users.
