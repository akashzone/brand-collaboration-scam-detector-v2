# Brand Collaboration Scam Detector v2

Helps creators and influencers check whether a brand collaboration offer (message, email or URL) is genuine or a scam, using an explainable risk score.

## Why this project

Fake brand deals that ask creators for upfront fees, login details or clicks on phishing links are a common scam. This is v2 of a project I previously built and deployed (React → Express → Python FastAPI). v2 is a fresh rebuild in JavaScript on Node.js, with a cleaner architecture, background job processing, caching, tests, Docker and CI/CD.

> **Current state:** early development. The backend foundation is in place (server, config validation, error handling). The scam detection features are not built yet.

## Features

### Built

- **Express server** with JSON request body parsing.
- **Health check endpoint:** `GET /health` returns status, uptime and a timestamp.
- **Validated environment config:** settings are checked with Zod at startup. If one is missing or invalid, the server prints a readable error and refuses to start.
- **Centralised error handling** with a consistent JSON error format. Malformed JSON bodies return `400`. Unexpected errors return a generic `500` message and are logged on the server. Stack traces are included only in development.
- **404 handling** for unknown routes, using the same JSON error format.

### Planned

- **Text analysis:** urgency, upfront payment requests, credential requests, unrealistic offers.
- **URL extraction and analysis:** link shorteners, IP-based URLs, suspicious keywords, brand–domain mismatch.
- **Domain age lookup** via RDAP.
- **Gemini-based structured analysis** of the offer.
- **Configurable risk scoring engine** that combines the checks into an explainable score.
- **User accounts** with JWT authentication.
- **Analysis history** per user.
- **Redis** caching and rate limiting.
- **BullMQ background jobs** for running analyses.

## Tech stack

| Area | Technology | Status |
| --- | --- | --- |
| Runtime | Node.js 22 | ✅ in use |
| Backend framework | Express 5 | ✅ in use |
| Language | JavaScript (CommonJS) | ✅ in use |
| Validation | Zod | ✅ in use |
| Database | MongoDB + Mongoose | 🔜 planned |
| Cache | Redis | 🔜 planned |
| Background jobs | BullMQ | 🔜 planned |
| Authentication | JWT | 🔜 planned |
| AI | Gemini API | 🔜 planned |
| Domain intelligence | RDAP | 🔜 planned |
| Frontend | React, Vite, Tailwind, React Router, TanStack Query | 🔜 planned |
| Testing | Jest, Supertest | 🔜 planned |
| DevOps | Docker, Docker Compose, GitHub Actions | 🔜 planned |

## Architecture

The backend is a **modular monolith**: one Express application, organised into feature modules (auth, users, analysis). There are no microservices. Each module keeps its own routes, controllers, services and data access together.

### Planned analysis flow

```
Client
  │  submit offer (text / email / URL)
  ▼
Express API ── validate request
  │
  ├─ save analysis record (MongoDB, status: pending)
  └─ add job to BullMQ queue
                │
                ▼
             Worker
               ├─ rules engine
               ├─ URL engine
               ├─ RDAP domain lookup
               └─ Gemini analysis
                │
                ▼
           Risk scoring
                │
                ▼
     Result saved to MongoDB
                │
Client polls the API for the result ◄┘
```

None of this flow is built yet. Today the API only has the health check.

### Folder structure

Folders marked *(empty)* only contain a `.gitkeep` placeholder for now.

```
.
├── .github/
│   └── workflows/          # CI/CD pipelines (empty)
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── env.js      # Loads and validates environment variables with Zod
│   │   ├── database/       # MongoDB connection setup (empty)
│   │   ├── middleware/
│   │   │   ├── errorHandler.js  # Turns every error into the JSON error format
│   │   │   └── notFound.js      # Creates a 404 error for unknown routes
│   │   ├── modules/        # Feature modules
│   │   │   ├── analysis/   # Scam analysis feature (empty subfolders)
│   │   │   │   ├── controllers/   # Handle HTTP requests and responses
│   │   │   │   ├── engines/       # Detection engines (rules, URL, RDAP, Gemini)
│   │   │   │   ├── repositories/  # Database access
│   │   │   │   ├── routes/        # Route definitions
│   │   │   │   ├── schemas/       # Zod request schemas
│   │   │   │   ├── services/      # Business logic
│   │   │   │   ├── types/         # Shared data shapes for the module
│   │   │   │   └── utils/         # Module-specific helpers
│   │   │   ├── auth/       # Authentication (empty)
│   │   │   └── users/      # User accounts (empty)
│   │   ├── queues/         # BullMQ queue definitions (empty)
│   │   ├── types/          # Shared data shapes (empty)
│   │   ├── utils/
│   │   │   └── AppError.js # Custom error class with an HTTP status code
│   │   ├── workers/        # BullMQ job processors (empty)
│   │   ├── app.js          # Express app: middleware, routes, error handling
│   │   └── server.js       # Entry point: starts the server on the configured port
│   ├── tests/              # Jest + Supertest tests (empty)
│   └── package.json
├── docker/                 # Dockerfiles and Compose config (empty)
├── docs/
│   ├── architecture/       # Architecture notes (empty)
│   └── development/        # Development notes (empty)
├── frontend/               # React + Vite client (empty)
├── .env.example            # Template for environment variables
└── README.md
```

## Getting started

### Prerequisites

- Node.js 22 or newer
- npm
- Git

### Steps

```bash
git clone https://github.com/akashzone/brand-collaboration-scam-detector-v2.git
cd brand-collaboration-scam-detector-v2/backend
npm install
cp ../.env.example .env      # Windows PowerShell: Copy-Item ..\.env.example .env
npm run dev
```

You should see:

```
Server is running on 5000
```

> **Windows note:** in PowerShell, `curl` is an alias for a different command. Use `curl.exe` instead.

### Check that it's working

```bash
curl.exe http://localhost:5000/health
```

Expected response (the `uptime` and `timestamp` values will differ):

```json
{
  "status": "ok",
  "uptime": 2.03,
  "timestamp": "2026-12-12T04:14:58.618Z"
}
```

## Environment variables

The template is `.env.example` at the repo root. The backend reads `.env` from the `backend/` folder.

| Variable | Required now? | Description |
| --- | --- | --- |
| `NODE_ENV` | ✅ Yes, validated | One of `development`, `production` or `test`. The server will not start without it. Stack traces are shown in error responses only in `development`. |
| `PORT` | Optional, validated | Port the server listens on. Must be a positive whole number. Defaults to `5000`. |
| `MONGODB_URI` | ❌ No, later phase | MongoDB connection string. |
| `REDIS_URL` | ❌ No, later phase | Redis connection URL. |
| `JWT_SECRET` | ❌ No, later phase | Secret key used to sign JWTs. |
| `JWT_EXPIRES_IN` | ❌ No, later phase | How long a JWT stays valid. |
| `GEMINI_API_KEY` | ❌ No, later phase | API key for the Gemini API. |
| `CLIENT_URL` | ❌ No, later phase | URL of the frontend. |

Only `NODE_ENV` and `PORT` are checked by `backend/src/config/env.js` today. The others are in the template for later phases and are not read by the code yet.

## API

### Endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/health` | Returns server status, uptime in seconds and the current time. |

Example response (`200 OK`):

```json
{
  "status": "ok",
  "uptime": 2.03,
  "timestamp": "2026-12-12T04:14:58.618Z"
}
```

### Error response format

Every error response has the same shape:

```json
{
  "success": false,
  "error": {
    "message": "Route not found: /nope",
    "statusCode": 404
  }
}
```

The example above is the response to `GET /nope` (`404 Not Found`). Other errors you may see today:

- `400`: `"Invalid JSON payload"` when the request body is malformed JSON.
- `500`: `"Internal Server Error"` for unexpected errors. The real details are logged on the server, not sent to the client.

When `NODE_ENV=development`, the `error` object also contains a `stack` field with the stack trace.

## Scripts

Run these from the `backend/` folder.

| Script | Command | What it does |
| --- | --- | --- |
| `npm run dev` | `node --watch --env-file=.env src/server.js` | Starts the server for development. Loads `.env` and restarts automatically when a file changes. |
| `npm start` | `node --env-file-if-exists=.env src/server.js` | Starts the server normally. Loads `.env` if it exists; otherwise uses the environment variables that are already set (for example, on a hosting platform). |

## Roadmap

- [x] **1. Project setup:** folder structure, Git, `.env.example`, `.gitignore`, Node 22 pinned.
- [ ] **2. Backend foundation** *(in progress)*: Express server, health check, Zod-validated config, centralised error handling and 404 handling are done.
- [ ] **3. MongoDB**
- [ ] **4. Authentication**
- [ ] **5. Scam detection engine**
- [ ] **6. Redis**
- [ ] **7. BullMQ**
- [ ] **8. Frontend**
- [ ] **9. Testing**
- [ ] **10. Docker**
- [ ] **11. CI/CD**
- [ ] **12. Deployment**

## Previous version

v1 used React for the frontend, an Express backend and a separate Python FastAPI service for analysis. v2 rebuilds it in JavaScript on Node.js, with no Python.

## Author

**Your Name** — [GitHub](link) · [LinkedIn](link)
