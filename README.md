# Brand Collaboration Scam Detector v2

## Overview

Brand Collaboration Scam Detector v2 helps creators and influencers judge whether a brand collaboration offer is genuine or a scam. It will analyze offer messages and the domains behind them, combining rule-based checks, domain intelligence (RDAP) and AI-assisted analysis (Gemini) into a risk assessment.

## Technology Stack

| Area | Technology |
| --- | --- |
| Frontend | React, TypeScript, Vite |
| Backend | Node.js, Express, JavaScript (CommonJS) |
| Database | MongoDB, Mongoose |
| Caching | Redis |
| Background jobs | BullMQ |
| Validation | Zod |
| Authentication | JWT |
| AI integration | Gemini API |
| Domain intelligence | RDAP |
| Testing | Jest, Supertest |
| Containerization | Docker, Docker Compose |
| CI/CD | GitHub Actions |

The whole scam detection engine is written in JavaScript on Node.js.

## High-Level Architecture

```
frontend/        React + Vite client
backend/
  src/
    config/      Environment and app configuration
    modules/     Feature modules (auth, users, analysis)
      analysis/  controllers → services → repositories, plus detection engines
    middleware/  Express middleware (auth, validation, errors)
    queues/      BullMQ queue definitions
    workers/     BullMQ job processors
    database/    MongoDB connection and setup
    utils/       Shared helpers
    types/       Shared TypeScript types
    app.ts       Express app setup
    server.ts    Server entry point
  tests/         Jest + Supertest tests
docs/            Architecture and development docs
docker/          Dockerfiles and Compose config
.github/workflows/  CI/CD pipelines
```

Planned request flow: the client submits an offer, the API validates it and queues an analysis job, a worker runs the detection engines (rules, RDAP, Gemini), and the result is stored in MongoDB, with Redis used for caching.

## Current Development Status

**Initial setup only.** The folder structure exists, but no features are implemented yet: no authentication, database connection, API endpoints, detection logic, background jobs or frontend. Dependencies have not been installed. Features will be built incrementally.

## Environment Variables

Copy `.env.example` to `.env` and fill in the values once the related features are implemented.
