# RCCSM College of Managements — Institutional Website & Centralized ERP

A modular, full-stack College ERP, Public Institutional Website, Dynamic Department Administration System, Student Portal, and Faculty Portal built for **RCCSM College of Managements** (Nayagarh, Odisha, India).

## Architecture

- **`/frontend`**: React 19 + TypeScript + Vite + Tailwind CSS + Framer Motion + Recharts + Lucide React
- **`/backend`**: Node.js + Express.js + TypeScript + Prisma ORM + PostgreSQL + JWT + Zod + Swagger + Socket.IO
- **`/docs`**: System architecture, database schema, API documentation, RBAC roles, and Ubuntu VPS deployment guide

## Quick Start (Local Development)

1. Configure PostgreSQL and copy environment templates:
   - `cp backend/.env.example backend/.env` (update `DATABASE_URL` and JWT secrets)
   - `cp frontend/.env.example frontend/.env`
2. Install dependencies:
   ```bash
   npm --prefix backend install
   npm --prefix frontend install
   ```
3. Run Prisma migrations and seed development data:
   ```bash
   npm run prisma:generate
   npm run prisma:migrate
   npm run prisma:seed
   ```
4. Start backend and frontend:
   ```bash
   npm run dev:backend
   npm run dev:frontend
   ```
