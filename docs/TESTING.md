# Testing and Verification

## Existing automated tests

No test files or automated test framework are configured in `backend/package.json`. The current `npm test` script is npm's placeholder (`echo "Error: no test specified"`) and exits with a failure; it does not run tests. `backend/testMongo.js` is a database connectivity check, not an application test suite, and requires a live MongoDB connection.

## Checks performed during repository preparation

- `node --check` passed for the 21 backend JavaScript files and `frontend/chatbot-widget.js`.
- `npm test` was run and exited with code 1 because the configured script is the default “no test specified” placeholder; no automated tests ran.
- A live server/database check was not performed. Starting the app requires the configured MongoDB service, which was not exercised during this source-only verification.
- HTML inline scripts, the standalone TypeScript component, and frontend browser workflows were not tested by these syntax checks.

Syntax checks do not establish database connectivity, API behavior, browser behavior, or Gemini responses.

## Manual verification recommendations

- Test signup/login with synthetic accounts in a disposable MongoDB database.
- Verify student profile/favorites/apply flows and company posting/application views.
- Verify admin routes only after adding server-side authorization.
- Exercise chat with Gemini unset and configured, and verify fallback responses.
- Add automated tests for validation, ownership, authorization, and error paths before production use.
