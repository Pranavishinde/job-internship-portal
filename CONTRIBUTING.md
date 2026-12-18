# Contributing

Thanks for your interest in the Job & Internship Portal.

## Before opening a change

- Read the project setup and known security limitations in [README.md](README.md) and [docs/SECURITY.md](docs/SECURITY.md).
- Keep credentials, `.env`, tokens, real applicant data, resumes, and unsanitized screenshots out of commits.
- Prefer focused changes that preserve existing portal workflows.
- Add automated tests when adding behavior; the current backend package does not have a configured test suite.

## Local checks

```powershell
Set-Location .\backend
npm ci
node --check index.js
```

Check any modified JavaScript files with `node --check`. The current `npm test` command is an unconfigured placeholder, not a passing test suite.

## Pull requests

Describe the problem and implementation, list checks actually run, and include sanitized screenshots for visible UI changes. Never claim tests passed unless they were executed. Do not include secrets or personal data in the pull request.
