# Brand Collaboration Scam Detector v2

Full-stack app that analyses brand collaboration messages, emails and URLs sent to creators and returns an explainable scam risk score. This is a rebuild of an earlier React → Express → FastAPI version. v2 is JavaScript on Node.js end to end.

## Hard constraints
- No Python, FastAPI or Python services. The whole analysis engine is Node.js + JavaScript.
- No TypeScript. The project was deliberately converted to plain JavaScript (CommonJS). Don't reintroduce .ts files, tsconfig or type packages.
- Modular monolith. No microservices.
- Don't add folders, files or dependencies the current task doesn't need.

## This is a learning project
The developer is learning backend development (Express, MongoDB, Redis, BullMQ, Docker, CI/CD) while building this.
- Go slowly: one concept per step, short explanations in simple language.
- Before asking him to implement something, explain what it is, why we need it and what problem it solves in this app.
- Let him write the code. Give clear specs, hints and small examples, not finished modules.
- When showing code, explain it line by line in beginner-friendly terms.
- Review his code honestly: run it, test edge cases, point out problems directly.
- Work on one small task at a time. Inspect relevant files before proposing changes.
- Don't edit files unless he explicitly asks.
- After each task: list changed files, give test commands, suggest a conventional commit message, and add a one or two sentence "how to explain this in an interview".

## Stack
- Backend: Node.js 22, Express 5, JavaScript (CommonJS), Zod, MongoDB + Mongoose, Redis, BullMQ, JWT, Jest + Supertest
- Frontend: React, Vite, Tailwind CSS, React Router, TanStack Query, Zod
- Intelligence: rule engine, URL analysis, RDAP domain lookups, Gemini (structured output only)
- DevOps: Docker, Docker Compose, GitHub Actions

## Backend conventions
- CommonJS: require() / module.exports, "type": "commonjs" in package.json.
- Relative requires without file extensions: require("./config/env").
- app.js builds and exports the Express app. server.js only calls listen(), which keeps the app testable with Supertest.
- Env vars: read only through src/config/env.js (Zod-validated, fails fast with process.exit(1)). Never read process.env anywhere else. Add a variable to the schema only in the phase that first uses it.
- Errors: throw new AppError(message, statusCode) for expected failures. One errorHandler middleware (last in app.js) formats every error. It must keep all four parameters (err, req, res, next). Check what kind of error was thrown before using its properties.
- Express 5 forwards errors from async route handlers to the error middleware automatically, so don't use try/catch wrappers just to call next(err).
- Response shape:
  - success: { success: true, data }
  - error: { success: false, error: { message, statusCode } }
  - stack traces only when NODE_ENV=development, never in production.
- Middleware order in app.js: express.json() → routes → notFound → errorHandler.

## Commands (run in backend/)
- npm run dev: node --watch with .env
- npm start: run with .env if it exists
- On Windows PowerShell, use curl.exe, not curl.

## Git
- Conventional commits (feat:, fix:, chore:, docs:, test:, refactor:, ci:), lowercase, no trailing period.
- Feature branches for larger changes. Commit only completed, working tasks.
- Don't commit or merge unless asked.

## Roadmap and status
1. Project setup ✅
2. Backend foundation (in progress): health check ✅, Zod env config ✅, error handling + 404 ✅, JavaScript conversion ✅
   - Open fixes: PORT needs .max(65535); errorHandler should return 413 for oversized bodies (express.json errors carry status + expose:true) instead of 500; /health should use the { success, data } shape
   - Next: security middleware (helmet, cors), request validation with Zod
3. MongoDB · 4. Authentication · 5. Scam detection engine · 6. Redis · 7. BullMQ · 8. Frontend · 9. Testing · 10. Docker · 11. CI/CD · 12. Deployment