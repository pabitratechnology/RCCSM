# Ubuntu VPS Deployment Guide

1. Provision Ubuntu 22.04/24.04 LTS with Node.js 22+, PostgreSQL 16+, Nginx, and PM2.
2. Create PostgreSQL database and user, then set `DATABASE_URL` in `backend/.env`.
3. Build backend & run migrations:
   ```bash
   cd backend
   npm ci
   npx prisma generate
   npx prisma migrate deploy
   npm run build
   pm2 start dist/server.js --name hmch-erp-api
   ```
4. Build frontend:
   ```bash
   cd frontend
   npm ci
   npm run build
   ```
5. Serve `frontend/dist` via Nginx and proxy `/api/` and `/socket.io/` to `http://127.0.0.1:5000`, with Certbot SSL enabled.
