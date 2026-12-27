# System Architecture

- **Strict Frontend/Backend Separation**: `frontend/` contains only React UI, routing, and API clients; `backend/` contains all Express routes, RBAC enforcement, Prisma ORM queries, and business logic.
- **Centralized PostgreSQL Database**: Single source of truth for all institutional, departmental, academic, financial, and CMS data.
- **Dynamic Department Admin Engine**: Instead of hardcoding per-department dashboards, a single `/department/:slug/dashboard` route and `/api/v1/departments/:slug/dashboard` endpoint dynamically load the department and enforce `requireDepartmentAccess` on the server.
- **Security**: Server-side JWT verification (`authenticate`), role checks (`requireRoles`), department isolation (`requireDepartmentAccess`), Helmet, CORS, rate limiting, and `AuditLog` tracking.
