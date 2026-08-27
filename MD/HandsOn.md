Hands-on

Task Overview: Continued from Module

1. Build a backend API for the portfolio app.
2. Set up an Express + TypeScript project in the backend/ folder
3. Create endpoints: GET /api/projects, POST /api/projects, GET /api/projects/:id, DELETE /api/projects/:id
4. For now, store data in an in-memory array
5. Implement Zod validation for POST requests
6. Implement consistent error handling
7. Connect the frontend from Module 3 to this API using fetch Tools Required: Node.js 18+, Express, TypeScript (ts-node-dev), Zod, Postman or Thunder Client for endpoint testing, Git & GitHub.

Expected Output: A backend/ folder in the repository containing a working Express + TypeScript REST API, connected to the React frontend from Module 3 via fetch.

Portfolio Alignment: Adds the backend data layer — the portfolio app can now dynamically manage projects through a real API instead of hardcoded frontend arrays. This sets up the architecture for database integration in Module 5.

Assessment Details: Assessed on correct use of HTTP methods and status codes, Zod validation implementation on POST requests, error handling consistency across all endpoints, and successful frontend-backend data flow.

Bonus Tasks: Bonus 1 — Request Logging Middleware: Create a custom middleware that logs every request in the format: [timestamp] METHOD /path - StatusCode - ResponseTime ms.
Bonus 2 — Rate Limiting: Implement rate limiting using express-rate-limit (max 10 requests per 15 minutes per IP).
Bonus 3 — API Documentation with Swagger: Auto-generate API documentation using swagger-jsdoc and swagger-ui-express.