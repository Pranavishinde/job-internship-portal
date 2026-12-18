# System Architecture

## Runtime components

- **Browser frontend:** static HTML pages, embedded page scripts, and reusable chatbot widget JavaScript/CSS.
- **Express API:** `backend/index.js` owns the active server, direct endpoint handlers, JSON parsing, CORS, and error handling.
- **MongoDB:** Mongoose persists users, listings, applications, profiles, companies, and chat exchanges.
- **Gemini:** optional external text generation using `GEMINI_API_KEY` and `GEMINI_MODEL`.
- **Local assistant modules:** `backend/utils/chatbotEngine.js` and `backend/data/chatbotData.js` support predefined and fallback responses.

```mermaid
flowchart LR
  subgraph Client
    Pages[HTML pages]
    BrowserJS[Browser JavaScript and chatbot widget]
  end
  Pages --> BrowserJS
  BrowserJS -->|JSON over HTTP| Express[Express API :5000]
  Express -->|Mongoose operations| Mongo[(MongoDB)]
  Express -->|Optional prompt and response| Gemini[Gemini API]
  Express --> Local[Local chatbot intent and content modules]
  Local --> Express
  Gemini --> Express
  Express --> BrowserJS
```

## Request flow

1. A browser page constructs an HTTP request to the local API address.
2. Express parses JSON or URL-encoded payloads (configured limits are 20 MB).
3. The active handler checks request values and queries/updates a Mongoose model. Validation is inconsistent across handlers.
4. For chat, local intent and topic logic selects a response path; Gemini is called only when configured and relevant. Some handlers store chat exchanges in MongoDB by a browser-generated session ID.
5. JSON response data is rendered by the browser script.

## Workflow diagram

```mermaid
sequenceDiagram
  actor User
  participant UI as Browser page
  participant API as Express API
  participant DB as MongoDB
  participant AI as Gemini (optional)
  User->>UI: Browse, sign in, apply, or ask assistant
  UI->>API: HTTP request with JSON
  API->>DB: Read or write documents
  DB-->>API: Query result
  opt Gemini configured and handler uses AI
    API->>AI: Generate response
    AI-->>API: Text response
  end
  API-->>UI: JSON response
  UI-->>User: Updated page or assistant answer
```

## Current constraints

- Frontend API URLs are hard-coded to `http://localhost:5000` in page/widget code.
- CORS is enabled broadly with `cors()`.
- No static-file serving middleware is configured in the API entry point; serve `frontend/` separately.
- The standalone Angular chatbot component is not wired into an Angular application.
- Server-side authorization is absent from admin endpoints and several company/application routes.

## Diagram files

- [System architecture](diagrams/system-architecture.mmd)
- [Application workflow](diagrams/application-workflow.mmd)
- [Authentication workflow](diagrams/authentication.mmd)
- [Database relationships](diagrams/database-relationships.mmd)
