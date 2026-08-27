# Module 4 — Portfolio Backend API

Full-stack portfolio application with a REST API backend and React frontend, built for GDGOC Module 4.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 19, TypeScript, Vite, React Router |
| Backend | Express, TypeScript, Zod |
| Middleware | express-rate-limit, custom logger |

## Project Structure

```
Module 4/
├── backend/                  # REST API server
│   └── src/
│       ├── index.ts          # Entry point
│       ├── routes/           # Route definitions
│       ├── controllers/      # Business logic + Zod validation
│       ├── middleware/        # Logger, error handler, rate limiter
│       ├── types/            # TypeScript interfaces
│       └── data/             # In-memory project data
├── frontend/                 # React SPA
│   └── src/
│       ├── components/       # UI components
│       ├── pages/            # Route pages
│       ├── services/         # API fetch functions
│       ├── interfaces/       # TypeScript types
│       └── hooks/            # Custom hooks
└── MD/                       # Module documentation
    ├── materi.md             # Learning material
    ├── HandsOn.md            # Task specification
    └── PLANNING.md           # Implementation plan
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Backend

```bash
cd backend
npm install
npm run dev
```

Server runs on `http://localhost:3000`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` with a proxy to the backend.

## API Endpoints

| Method | Endpoint | Status | Description |
|--------|----------|--------|-------------|
| GET | `/api/projects` | 200 | List all projects |
| GET | `/api/projects/:id` | 200, 404 | Get single project |
| POST | `/api/projects` | 201, 400 | Create project (Zod validated) |
| DELETE | `/api/projects/:id` | 200, 404 | Delete project |
| GET | `/api/health` | 200 | Health check |

### POST `/api/projects`

**Request body:**

```json
{
  "title": "Project Name",
  "description": "Project description (10-500 chars)",
  "techStack": ["React", "TypeScript"],
  "year": 2026,
  "liveUrl": "https://example.com",
  "githubUrl": "https://github.com/user/repo"
}
```

**Required fields:** `title`, `description`, `techStack`, `year`

**Optional fields:** `liveUrl`, `githubUrl`, `image`

## Middleware

- **Request Logging** — `[timestamp] METHOD /path - StatusCode - ResponseTime ms`
- **Rate Limiting** — 10 requests per 15 minutes per IP
- **Error Handler** — Consistent `{ error, details }` response format

## Scripts

### Backend

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Compile TypeScript |
| `npm start` | Run compiled server |

### Frontend

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build for production |
| `npm run lint` | Run oxlint |
| `npm run preview` | Preview production build |
