# Installation Guide

## Prerequisites

- Node.js 22 LTS (the project was inspected with Node.js 22.19.0) and npm.
- MongoDB local or hosted instance reachable from the development machine.
- Optional Gemini API key for generated chat responses.
- A static file server for the `frontend/` directory. The repository does not include a frontend server/build package.

## Setup

From the repository root:

```powershell
Set-Location .\backend
npm ci
Copy-Item .env.example .env
```

Edit `backend/.env` with local settings. `MONGO_URI` must point to the MongoDB instance you intend to use. Set a unique `ADMIN_PASSWORD`; add `GEMINI_API_KEY` only if using Gemini generation. Do not share or commit `.env`.

## Run the backend

From `backend/`:

```powershell
node index.js
```

The entry point connects to MongoDB before listening on `PORT` (default `5000`). A failed MongoDB connection prevents the API from starting.

## Run the frontend

Serve the `frontend/` directory using a local static web server and open `home.html` or `login.html`. The current pages call `http://localhost:5000`; if serving from another origin, the browser sends cross-origin requests and the backend currently has broad CORS enabled. Do not expose this setup publicly without restricting origins and adding server-side authorization.

## Optional MongoDB connection check

From `backend/`, `node testMongo.js` uses `MONGO_URI` from `.env` and sends a ping. Run it only when you intend to connect to the configured database.

## Troubleshooting

- **API does not start:** check Node version, `npm ci`, and the MongoDB URI/availability. Do not paste the connection string into logs or issue trackers.
- **Gemini unavailable:** check `GEMINI_API_KEY`, quota, and network access. Local fallback responses remain available for supported flows.
- **Frontend requests fail:** confirm the backend is listening on port 5000 and that the frontend is served over HTTP rather than opened as a local file.
- **Admin login fails:** verify `ADMIN_USERNAME` and `ADMIN_PASSWORD` in the local backend environment.
