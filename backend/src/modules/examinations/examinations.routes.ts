import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { prisma } from '../../database/prisma';
import { authenticate } from '../../middlewares/auth.middleware';
import { requireRoles } from '../../middlewares/rbac.middleware';
import { sendSuccess, sendError } from '../../utils/apiResponse';
import { recordAuditLog } from '../../utils/audit';

const router = Router();

router.use(authenticate);

router.get(
  '/',
  requireRoles('SUPER_ADMIN', 'DEPARTMENT_ADMIN', 'EXAM_CONTROLLER', 'FACULTY'),
  async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const exams = await prisma.exam.findMany({
        include: {
          department: { select: { name: true, code: true } },
          academicSession: { select: { name: true } },
          _count: { select: { examSubjects: true, results: true } },
        },
        orderBy: { startDate: 'desc' },
      });
      return sendSuccess(res, exams);
    } catch (err) {
      return next(err);
    }
  }
);

router.post(
  '/',
  requireRoles('SUPER_ADMIN', 'EXAM_CONTROLLER', 'DEPARTMENT_ADMIN'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = z
        .object({
          departmentId: z.string().min(1),
          academicSessionId: z.string().min(1),
          title: z.string().min(3),
          examType: z.enum(['INTERNAL_ASSESSMENT', 'PRACTICAL', 'THEORY', 'UNIVERSITY']),
          startDate: z.string(),
          endDate: z.string(),
        })
        .parse(req.body);

      const exam = await prisma.exam.create({
        data: {
          ...data,
          startDate: new Date(data.startDate),
          endDate: new Date(data.endDate),
        },
      });

      await recordAuditLog({
        userId: req.user!.id,
        action: 'CREATE_EXAM',
        entityType: 'Exam',
        entityId: exam.id,
        ipAddress: req.ip,
      });

      return sendSuccess(res, exam, 'Examination created', 201);
    } catch (err) {
      return next(err);
    }
  }
);

router.patch(
  '/:id/status',
  requireRoles('SUPER_ADMIN', 'EXAM_CONTROLLER'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = String(req.params.id);
      const { status } = z
        .object({ status: z.enum(['DRAFT', 'VERIFIED', 'APPROVED', 'PUBLISHED']) })
        .parse(req.body);

      const existing = await prisma.exam.findUnique({ where: { id } });
      if (!existing) return sendError(res, 'Exam not found', 404);

      const updated = await prisma.exam.update({ where: { id }, data: { status } });

      await recordAuditLog({
        userId: req.user!.id,
        action: `EXAM_STATUS_${status}`,
        entityType: 'Exam',
        entityId: id,
        ipAddress: req.ip,
      });

      return sendSuccess(res, updated, `Exam status updated to ${status}`);
    } catch (err) {
      return next(err);
    }
  }
);

export default router;
