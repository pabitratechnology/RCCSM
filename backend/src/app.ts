import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import swaggerUi from 'swagger-ui-express';
import { env } from './config/env';
import { swaggerSpec } from './config/swagger';
import { errorHandler } from './middlewares/error.middleware';
import authRoutes from './modules/auth/auth.routes';
import superAdminRoutes from './modules/super-admin/super-admin.routes';
import departmentRoutes from './modules/departments/departments.routes';
import studentRoutes from './modules/students/students.routes';
import facultyRoutes from './modules/faculty/faculty.routes';
import publicRoutes from './modules/public/public.routes';
import admissionsRoutes from './modules/admissions/admissions.routes';
import academicsRoutes from './modules/academics/academics.routes';
import attendanceRoutes from './modules/attendance/attendance.routes';
import examinationsRoutes from './modules/examinations/examinations.routes';
import financeRoutes from './modules/finance/finance.routes';
import libraryRoutes from './modules/library/library.routes';
import iqacRoutes from './modules/iqac/iqac.routes';
import cmsRoutes from './modules/cms/cms.routes';
import grievancesRoutes from './modules/grievances/grievances.routes';

export const app = express();

// Security & Core Middlewares
app.use(helmet());
app.use(
  cors({
    origin: env.frontendUrl,
    credentials: true,
  })
);
app.use(express.json({ limit: '2mb' }));
app.use(cookieParser());
app.use(morgan(env.nodeEnv === 'production' ? 'combined' : 'dev'));

app.use(
  '/api',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 300,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

// Health Check
app.get('/api/v1/health', (_req, res) => {
  res.json({
    success: true,
    service: 'RCCSM College of Managements ERP API',
    status: 'healthy',
    timestamp: new Date().toISOString(),
  });
});

// Swagger API Documentation
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Versioned REST APIs
app.use('/api/v1/public', publicRoutes);
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/super-admin', superAdminRoutes);
app.use('/api/v1/departments', departmentRoutes);
app.use('/api/v1/students', studentRoutes);
app.use('/api/v1/faculty', facultyRoutes);
app.use('/api/v1/admissions', admissionsRoutes);
app.use('/api/v1/academics', academicsRoutes);
app.use('/api/v1/attendance', attendanceRoutes);
app.use('/api/v1/examinations', examinationsRoutes);
app.use('/api/v1/finance', financeRoutes);
app.use('/api/v1/library', libraryRoutes);
app.use('/api/v1/iqac', iqacRoutes);
app.use('/api/v1/cms', cmsRoutes);
app.use('/api/v1/grievances', grievancesRoutes);

// Centralized Error Handler
app.use(errorHandler);
