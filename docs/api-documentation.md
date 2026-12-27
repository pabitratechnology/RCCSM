# API Documentation

Base URL: `/api/v1`
Interactive Swagger UI: `/api/docs`

- `GET /api/v1/health` — Service health check
- `GET /api/v1/public/overview` — Public institution, departments, courses, notices, events
- `GET /api/v1/public/departments/:slug` — Public SEO-friendly department details
- `POST /api/v1/public/admission-enquiry` — Submit admission enquiry
- `POST /api/v1/auth/login` — Authenticate and issue JWT access + refresh tokens
- `POST /api/v1/auth/refresh` — Rotate refresh token
- `GET /api/v1/auth/me` — Current authenticated user profile
- `GET /api/v1/super-admin/dashboard` — Master institutional KPIs and audit logs
- `POST /api/v1/super-admin/departments` — Dynamic department generator
- `POST /api/v1/super-admin/department-admins` — Create department-scoped admin
- `GET /api/v1/departments/:slug/dashboard` — Scoped department dashboard
- `GET /api/v1/students/me/dashboard` — Student portal dashboard
- `GET /api/v1/faculty/me/dashboard` — Faculty portal dashboard
