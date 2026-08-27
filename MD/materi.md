Server-Side Thinking
From Browser to Server
Fundamental differences:

Frontend: Runs in browser, user-facing, manipulates DOM
Backend: Runs on server, no DOM, handles business logic, database, authentication Node.js allows JavaScript to run on the server. With TypeScript, we get type safety across the entire stack.

Recommended backend project structure:
backend/src/routes/ — Route handlers
backend/src/controllers/ — Business logic
backend/src/middleware/ — Custom middleware
backend/src/types/ — TypeScript types/interfaces
backend/src/index.ts — Entry point
backend/tsconfig.json
backend/package.json Reference: Node.js Official Docs | What is REST? — restfulapi.net


REST API Design Principles

HTTP Methods, Status Codes, and Error Handling

HTTP Methods
GET — Retrieve data (e.g. GET /api/projects)
POST — Create new data (e.g. POST /api/projects)
PUT/PATCH — Update data (e.g. PATCH /api/projects/:id)
DELETE — Delete data (e.g. DELETE /api/projects/:id) Important status codes
200 OK — Request succeeded
201 Created — New resource successfully created
400 Bad Request — User input is invalid
401 Unauthorized — Not yet authenticated
403 Forbidden — Does not have permission
404 Not Found — Resource not found
500 Internal Server Error — Bug in the server

Input Validation with Zod

Never trust data coming into the API. Validate ALL input:
``typescript import { z } from 'zod'; const ProjectSchema = z.object({ title: z.string().min(1).max(100), description: z.string().min(10).max(500), techStack: z.array(z.string()).min(1), liveUrl: z.string().url().optional(), githubUrl: z.string().url(), }); type ProjectInput = z.infer<typeof ProjectSchema>; `` Reference: Zod Documentation | Express.js Guide