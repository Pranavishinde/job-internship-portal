# API Documentation

The API listens on `PORT` (default `5000`) after connecting to MongoDB. It currently uses unversioned JSON routes. The frontend assumes `http://localhost:5000`. Authentication and authorization are not consistently enforced; do not expose this API to untrusted clients.

## Active routes

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/` | Health-style response (`Server Running`). |
| POST | `/signup` | Create a student/company user and hash the submitted password. |
| POST | `/login` | User login and environment-configured admin login. User login returns account details; it does not issue a JWT. |
| POST | `/apply` | Create a job/internship application. |
| GET | `/favorites/:email` | Read favorites for the identified user. |
| POST | `/favorites` | Add/update a favorite. |
| DELETE | `/favorites/:email/:type/:postId` | Remove a favorite. |
| GET | `/admin/jobs` | List jobs. |
| GET | `/admin/internships` | List internships. |
| GET | `/admin/users` | List users. |
| GET | `/admin/applications` | List enriched applications. |
| PATCH | `/admin/job/:id/status` | Update job status. |
| PATCH | `/admin/internship/:id/status` | Update internship status. |
| DELETE | `/admin/job/:id` | Delete a job. |
| DELETE | `/admin/internship/:id` | Delete an internship. |
| DELETE | `/admin/user/:id` | Delete a user. |
| GET | `/chatbot/quick-actions` | Return quick-action labels. |
| GET | `/chatbot/interview-questions` | Return interview questions for a topic/offset/session. |
| GET | `/chatbot/aptitude-question` | Return an aptitude question. |
| POST | `/chatbot/aptitude-answer` | Check a selected aptitude answer and optionally add AI explanation. |
| POST | `/portal-chatbot` | Portal FAQ/opportunity guidance. |
| POST | `/chatbot` | Student career assistant and related modules. |
| POST | `/jobs` | Create a job through the mounted job router. |
| GET | `/jobs` | List jobs. |
| POST | `/internships` | Create an internship through the mounted router. |
| GET | `/internships` | List internships. |
| DELETE | `/internships/:id` | Delete an internship. |
| POST | `/profile` | Create/update profile data. |
| GET | `/profile/:email` | Read profile data by email. |
| POST | `/company-login` | Company login. |
| GET | `/company-login/:email/applications` | Fetch applications associated with a company email. |

For exact request fields and response shapes, inspect the handlers in `backend/index.js` and `backend/routes/`. This document intentionally does not imply token protection where none exists.

## Not mounted

`backend/routes/auth.js` and `backend/routes/user.js` contain other authentication handlers, including JWT-related code, but `backend/index.js` does not mount them. `apply.js`, `applications.js`, and `company.js` are also not mounted. They are not active endpoints just because route files exist.

## Errors and validation

Handlers return JSON and commonly use 400/404/500 statuses. Validation is uneven; malformed or missing fields may reach model operations. The Express error handler handles oversized payloads (413) and returns a generic server error for other unhandled failures.
