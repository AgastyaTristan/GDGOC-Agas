# PLANNING.md - Backend API for Portfolio App

## Current State
- Frontend: Vite + React 19 + TypeScript SPA in `frontend/`
- All data (projects, experience, education, gallery) is hardcoded inline in components
- No backend, no API calls, no state management
- `projectsData` is duplicated in `Projects.tsx` and `projects-carousel.tsx`

## Goal
Build a REST API backend in `backend/` that serves projects data, then connect the frontend to fetch from it.

---

## Phase 1: Backend Setup

### Step 1.1 — Initialize backend project
- Create `backend/` folder at repo root (next to `frontend/`)
- `npm init -y`
- Install dependencies:
  - `express`, `cors`
  - `typescript`, `@types/express`, `@types/cors`, `@types/node`
  - `ts-node-dev` (dev)
  - `zod`
- Create `tsconfig.json` (target: ES2020, module: commonjs, strict: true, outDir: ./dist)
- Add scripts: `dev` (ts-node-dev --respawn src/index.ts), `build` (tsc), `start` (node dist/index.js)

### Step 1.2 — Project structure
```
backend/
├── src/
│   ├── index.ts              # Entry point — express app, middleware, routes
│   ├── routes/projects.ts    # /api/projects routes
│   ├── controllers/projects.ts # Business logic for projects
│   ├── middleware/
│   │   ├── errorHandler.ts   # Global error handler
│   │   ├── logger.ts         # Request logging (Bonus 1)
│   │   └── rateLimiter.ts   # Rate limiting (Bonus 2)
│   ├── types/index.ts        # TypeScript interfaces
│   └── data/projects.ts      # In-memory project data (seeded from portfolio)
├── tsconfig.json
├── package.json
└── .gitignore
```

---

## Phase 2: Data Layer

### Step 2.1 — Define types and seed data
- Create `Project` interface in `types/index.ts`: `id`, `title`, `description`, `techStack`, `image`, `githubUrl`, `liveUrl`, `tags`
- Create `zod` schema for POST validation in `controllers/projects.ts`
- Seed `data/projects.ts` with the 7 existing projects from `Projects.tsx`

---

## Phase 3: REST API Endpoints

### Step 3.1 — Implement routes
| Method | Endpoint | Status Codes | Description |
|--------|----------|--------------|-------------|
| GET | /api/projects | 200, 500 | List all projects |
| GET | /api/projects/:id | 200, 404, 500 | Get single project |
| POST | /api/projects | 201, 400, 500 | Create project (Zod validated) |
| DELETE | /api/projects/:id | 200, 404, 500 | Delete project |

### Step 3.2 — Zod validation on POST
- Required: `title` (string, 1-100), `description` (string, 10-500), `techStack` (array, min 1), `githubUrl` (url)
- Optional: `liveUrl` (url), `image` (string), `tags` (array)
- Return 400 with descriptive error messages on validation failure

### Step 3.3 — Error handling
- Wrap all handlers in try/catch
- Use a global error handling middleware
- Consistent error response format: `{ error: string, details?: any }`
- Handle 404 for missing resources

---

## Phase 4: Middleware (Bonus Tasks)

### Step 4.1 — Request logging (Bonus 1)
- Format: `[timestamp] METHOD /path - StatusCode - ResponseTime ms`
- Use `Date.now()` for timing, hook into `res.on('finish', ...)`

### Step 4.2 — Rate limiting (Bonus 2)
- Install `express-rate-limit`
- Max 10 requests per 15 minutes per IP
- Return 429 with message "Too many requests"

---

## Phase 5: Connect Frontend

### Step 5.1 — Add Vite proxy
- In `frontend/vite.config.ts`, add proxy: `/api` -> `http://localhost:3000`

### Step 5.2 — Refactor Projects.tsx
- Remove hardcoded `projectsData` array
- Add `useState` + `useEffect` to fetch from `/api/projects`
- Handle loading and error states
- Keep the `showAll` prop logic (slice on frontend or pass limit as query param)

### Step 5.3 — Refactor projects-carousel.tsx
- Remove duplicated `projectsData`
- Fetch from `/api/projects` or import from a shared service

### Step 5.4 — Create API service layer
- Create `frontend/src/services/api.ts` with fetch functions:
  - `getProjects()`, `getProject(id)`, `createProject(data)`, `deleteProject(id)`

---

## Phase 6: Testing & Verification

### Step 6.1 — Test with Postman/curl
- Test all 4 endpoints
- Test validation errors (missing fields, invalid URLs)
- Test 404 for nonexistent project
- Test rate limiting (11th request within 15 min)

### Step 6.2 — Test frontend connection
- Run backend on port 3000
- Run frontend on port 5173
- Verify projects load dynamically on the page
- Check browser network tab for successful API calls

---

## Files to Create/Modify

| Action | File |
|--------|------|
| CREATE | `backend/package.json` |
| CREATE | `backend/tsconfig.json` |
| CREATE | `backend/.gitignore` |
| CREATE | `backend/src/index.ts` |
| CREATE | `backend/src/types/index.ts` |
| CREATE | `backend/src/data/projects.ts` |
| CREATE | `backend/src/routes/projects.ts` |
| CREATE | `backend/src/controllers/projects.ts` |
| CREATE | `backend/src/middleware/errorHandler.ts` |
| CREATE | `backend/src/middleware/logger.ts` |
| CREATE | `backend/src/middleware/rateLimiter.ts` |
| CREATE | `frontend/src/services/api.ts` |
| MODIFY | `frontend/vite.config.ts` (add proxy) |
| MODIFY | `frontend/src/components/Projects.tsx` (fetch from API) |
| MODIFY | `frontend/src/components/projects-carousel.tsx` (fetch from API) |
