# Project Overview

## Purpose

The Job & Internship Portal is a student project intended to bring student opportunity browsing, company listing management, and basic application workflows into one web application. The available interface is a set of static browser pages backed by an Express API.

## Implemented scope

- Student and company account registration/login through the active `/signup` and `/login` API handlers.
- Student profile fields, job/internship listings, applications, and favorites stored through Mongoose models.
- Company listing creation and applicant display flows.
- Admin screens and API routes for browsing and managing portal records.
- Portal chat and student career-assistant experiences with Gemini integration and local content fallbacks.

The implementation is not a production-ready access-controlled service. Admin APIs and several personal-data routes are not protected by server-side authorization. Refer to [SECURITY.md](SECURITY.md).

## User journey

1. A user opens the landing or login page and chooses signup/login.
2. The frontend posts JSON to the backend at `http://localhost:5000`.
3. The backend reads/writes MongoDB documents.
4. Students browse jobs and internships, update profile fields, save favorites, and submit applications.
5. Companies create listings and request applications by company email.
6. Chat routes use local intent/content logic and may call Gemini for generated guidance.

## Technology

Node.js, Express, Mongoose, MongoDB, vanilla HTML/CSS/JavaScript, `bcryptjs`, `dotenv`, and the Google Generative AI SDK. `jsonwebtoken` and additional route modules are present, but the JWT route files are not mounted by the main entry point. The Angular chatbot files are standalone artifacts without an Angular application manifest/build setup.

## Repository contents

See the top-level [README](../README.md) for a directory map. `backend/models.json` is generated model metadata and is excluded from the public repository; `TODO.md` and local IDE settings are local development files and are also excluded.
