# Modules and Features

## Backend entry point — `backend/index.js`

Loads environment variables, configures Express body parsing and CORS, connects to MongoDB, mounts four route modules, and defines signup/login, application, favorites, admin, and chatbot endpoints. It selects the Gemini model from environment configuration and uses local responses when AI configuration or generation is unavailable.

## Accounts — `backend/models/User.js`, `backend/index.js`

The active signup path normalizes username/email and hashes user passwords with `bcryptjs` (cost factor 10). User records carry `student` or `company` role, login metadata, optional embedded student/company details, and embedded favorite entries. Admin login uses environment-configured credentials and returns an admin user object without a JWT.

Legacy `routes/auth.js` and `routes/user.js` also contain account handlers but are not mounted by `index.js`. Do not treat their presence as active API routes.

## Student experience — `frontend/student.html`, `frontend/store.html`

The student dashboard includes profile fields, resume builder/profile data, recommendations, available jobs and internships, favorites, application actions, and help/chat entry points. `store.html` is an older/alternate dashboard page; both files remain in source.

## Company experience — `frontend/company.html`

The company dashboard provides listing forms and applicant views. The API mounts `/company-login`, whose applicant lookup uses the company email. Some company records may use a legacy `Company` collection with plaintext password comparison; this path is a security limitation.

## Admin experience — `frontend/admin.html`

The admin page reads users, listings, and applications and supports status changes/deletion. Current `/admin/*` routes lack server-side authentication/authorization middleware, so the UI role gate is not a security boundary.

## Listings and applications

- `Job` and `Internship` schemas represent postings with company, title, location, skills, compensation, and status fields.
- The `/jobs` router supports posting/listing jobs.
- The `/internships` router supports posting/listing/deleting internships.
- `/apply` creates an `Application`; fields identify student/company by email and post ID/type.
- Favorites are embedded in a `User` and are exposed through direct API routes.

## Chat assistant

- `backend/utils/chatbotEngine.js` detects student intent and builds local responses for opportunity matching, interviews, aptitude practice, resume tips, skills, and FAQs.
- `backend/data/chatbotData.js` holds quick actions, interview question sets, aptitude questions, FAQs, and skill guidance.
- `backend/index.js` handles `/chatbot`, `/portal-chatbot`, quick-action, interview, and aptitude routes; Gemini is optional.
- `frontend/chatbot-widget.js` and `.css` provide a reusable browser widget. `home.html` also includes its own portal chat flow.
- `frontend/angular-chatbot/` contains a standalone Angular component but no Angular build project is included.

## Other route files

`profile.js` and `companyLogin.js` are mounted. `auth.js`, `user.js`, `apply.js`, `applications.js`, and `company.js` exist but are not mounted by the active server. The `Post` model is likewise not used by the active entry point.
