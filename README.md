# Job & Internship Portal

A student project for browsing job and internship listings, managing student profiles, submitting applications, and helping companies review applicants. The application combines a static HTML/CSS/JavaScript frontend with a Node.js and Express API backed by MongoDB. It also includes a Gemini-powered career assistant with local fallback content.

## Problem and objectives

Students need one place to explore early-career opportunities and keep profile and application information together. This project provides student, company, and admin screens for those workflows, plus a conversational helper for portal and career questions.

The repository documents the implementation as it exists. A number of security and runtime limitations are called out below and in [docs/SECURITY.md](docs/SECURITY.md); this code should be treated as a learning project and not deployed with real personal data until those are addressed.

## Features

- Student registration and login, profile editing, resume/profile data, opportunity browsing, favorites, and applications.
- Company login, job and internship posting, and applicant listing.
- Admin dashboard for listing users, jobs, internships, and applications; updating listing status; and deleting records.
- Gemini-backed portal and student career chat, with predefined FAQ, interview, aptitude, skill, and resume guidance fallback content.
- MongoDB persistence through Mongoose models.

The chat assistant saves conversations by a browser-generated session ID. It is not an authenticated account-scoped chat history.

## Technology stack

- **Backend:** Node.js, Express 5, Mongoose, MongoDB, `dotenv`, `bcryptjs`, `jsonwebtoken` (present in legacy route files), Google Generative AI SDK.
- **Frontend:** HTML, CSS, browser JavaScript. A standalone Angular chatbot component is also present, but there is no Angular workspace or build configuration in this repository.
- **Development:** npm and Git.

There is no MySQL database or Django backend in this project.

## Architecture

The browser loads static frontend pages and sends HTTP requests to the Express API, which reads and writes MongoDB documents. Chat routes may call Gemini when configured and use local module responses when not configured or when the AI call fails.

```mermaid
flowchart LR
  Browser[HTML CSS and browser JavaScript] -->|HTTP JSON| API[Express API]
  API -->|Mongoose| DB[(MongoDB)]
  API -->|Optional generation| Gemini[Gemini API]
  API --> Fallback[Local FAQ interview aptitude and skill content]
```

See the [architecture](docs/SYSTEM_ARCHITECTURE.md), [module guide](docs/MODULES.md), [database notes](docs/DATABASE.md), and [API list](docs/API_DOCUMENTATION.md) for implementation detail.

Mermaid source diagrams are available for the [system](docs/diagrams/system-architecture.mmd), [application workflow](docs/diagrams/application-workflow.mmd), [authentication workflow](docs/diagrams/authentication.mmd), and [database relationships](docs/diagrams/database-relationships.mmd).

## Project structure

```text
backend/
  index.js                 Express application and active API routes
  .env.example             Safe local configuration template
  models/                  Mongoose schemas
  routes/                  Additional route modules; only some are mounted
  data/chatbotData.js      Local interview, aptitude, FAQ, and skill content
  utils/chatbotEngine.js   Intent detection and fallback response builders
  package.json             Backend dependencies and npm scripts
frontend/
  home.html                Landing page and portal chat
  login.html               Student/company/admin login and signup UI
  student.html             Student dashboard
  company.html             Company dashboard
  admin.html               Admin dashboard
  chatbot-widget.*         Browser chatbot widget assets
  angular-chatbot/         Standalone Angular component files
docs/                      Architecture, setup, security, and API documentation
screenshots/               Capture checklist; no screenshots are included yet
```

## Requirements

- Node.js 22 LTS or another recent Node.js version compatible with the locked dependencies.
- npm.
- A reachable MongoDB instance and connection string.
- Optional: a Gemini API key for generated responses. Local chat modules provide fallback behavior when Gemini is unavailable.

The frontend does not have its own package manifest or build pipeline. Its API requests currently target `http://localhost:5000`.

## Installation and local setup

1. Clone the repository and enter the backend directory:

   ```powershell
   cd backend
   npm ci
   Copy-Item .env.example .env
   ```

2. Edit `backend/.env` locally. Set `MONGO_URI`, a unique `ADMIN_PASSWORD`, and optionally `GEMINI_API_KEY`. Do not commit `.env`.

3. Start the API from `backend/`:

   ```powershell
   node index.js
   ```

   The server connects to MongoDB before listening. The default port is `5000`; `PORT` can override it.

4. Serve the `frontend/` directory using a local static web server, then open `home.html` or `login.html`. Direct `file://` use may be blocked by browser fetch/CORS rules. Keep the API at `http://localhost:5000` unless you update the frontend API URL configuration.

5. Sign up a student or company account through the login page. The admin account is configured with `ADMIN_USERNAME` and `ADMIN_PASSWORD` in the backend environment.

See [docs/INSTALLATION.md](docs/INSTALLATION.md) for more detail and current constraints.

## Environment variables

| Name | Required | Purpose |
| --- | --- | --- |
| `PORT` | No | Express listen port; defaults to `5000`. |
| `MONGO_URI` | Yes | MongoDB connection string used by the server and connection check. |
| `GEMINI_API_KEY` | No | Enables Gemini response generation. |
| `GEMINI_MODEL` | No | Gemini model name; defaults to `gemini-2.5-flash`. |
| `ADMIN_USERNAME` | Yes for admin login | Admin login name. |
| `ADMIN_PASSWORD` | Yes for admin login | Admin login password. |
| `JWT_SECRET` | No for current mounted API | Used only by the currently unmounted legacy JWT route. |

Only placeholders are present in `backend/.env.example`.

## Roles

- **Student:** create an account, manage profile details and resume data, browse opportunities, save favorites, and apply.
- **Company:** post jobs and internships, then view applications associated with the company email.
- **Admin:** review and manage users and listings through the admin dashboard. The current API does not enforce authentication/authorization middleware on the admin endpoints; see the security warning before using them outside a trusted local environment.

## Database and API

MongoDB collections are created from the Mongoose models in `backend/models/`. The principal models are `User`, `Job`, `Internship`, `Application`, `Profile`, `Company`, and `Chat`; `Post` is also defined but is not used by the active application entry point. See [docs/DATABASE.md](docs/DATABASE.md).

Active routes are defined in `backend/index.js` and mounted route modules. The API is not versioned and most routes do not require a token. See [docs/API_DOCUMENTATION.md](docs/API_DOCUMENTATION.md) for the route inventory and the distinction between mounted and unused route files.

## Screenshots

No screenshots are included. Follow the capture checklist in [screenshots/README.md](screenshots/README.md). Use synthetic demo data and redact private details before adding images.

## Tests and verification

The backend package currently has no automated test suite. Its `npm test` script is the default placeholder and exits with an error. Static JavaScript syntax checks and any other checks actually run are recorded in [docs/TESTING.md](docs/TESTING.md).

## Security note

Before publication, credentials were moved out of source code and `.env` is ignored. Because database and AI credentials had previously existed in local project files, rotate them if they were shared, synced, backed up, or exposed elsewhere. This repository still has authorization and password-storage limitations documented in [SECURITY.md](SECURITY.md) and [docs/SECURITY.md](docs/SECURITY.md).

## Future improvements

- Add server-enforced authentication and role/ownership checks to every protected endpoint.
- Remove the legacy plaintext company-password path and migrate existing records to hashes.
- Add request validation, rate limiting, and production CORS configuration.
- Separate API base URL from frontend source and add a deployment configuration.
- Add automated tests for registration, applications, admin actions, and chat fallback behavior.
- Build and integrate the standalone Angular chatbot only if that is an intended frontend direction.

## Author

Created by **Pranavi Shinde** as a student project.

## License

This project is distributed under the MIT License. See [LICENSE](LICENSE).
