import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { prisma } from '../../database/prisma';
import { authenticate } from '../../middlewares/auth.middleware';
import { requireRoles } from '../../middlewares/rbac.middleware';
import { sendSuccess } from '../../utils/apiResponse';
import { recordAuditLog } from '../../utils/audit';

const router = Router();

router.use(authenticate);

router.get('/courses', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const courses = await prisma.course.findMany({
      where: { institutionId: req.user!.institutionId },
      include: { _count: { select: { batches: true, subjects: true, students: true } } },
      orderBy: { name: 'asc' },
    });
    return sendSuccess(res, courses);
  } catch (err) {
    return next(err);
  }
});

router.post(
  '/courses',
  requireRoles('SUPER_ADMIN'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = z
        .object({
          name: z.string().min(2),
          code: z.string().min(2),
          stream: z.string().default('Science'),
          level: z.enum(['UG_BA', 'UG_BSC', 'UG_BCOM', 'PG', 'CERTIFICATE']),
          durationYears: z.number().int().min(1).max(5).default(3),
          description: z.string().optional(),
        })
        .parse(req.body);

      const course = await prisma.course.create({
        data: {
          institutionId: req.user!.institutionId,
          ...data,
          code: data.code.toUpperCase(),
        },
      });

      await recordAuditLog({
        userId: req.user!.id,
        action: 'CREATE_COURSE',
        entityType: 'Course',
        entityId: course.id,
        ipAddress: req.ip,
      });

      return sendSuccess(res, course, 'Course created', 201);
    } catch (err) {
      return next(err);
    }
  }
);

router.get('/sessions', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const sessions = await prisma.academicSession.findMany({
      where: { institutionId: req.user!.institutionId },
      orderBy: { startDate: 'desc' },
    });
    return sendSuccess(res, sessions);
  } catch (err) {
    return next(err);
  }
});

router.get('/subjects', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const departmentId = req.query.departmentId ? String(req.query.departmentId) : undefined;
    const subjects = await prisma.subject.findMany({
      where: departmentId ? { departmentId } : undefined,
      include: {
        department: { select: { name: true, code: true } },
        course: { select: { name: true, code: true } },
      },
      orderBy: [{ semesterNum: 'asc' }, { code: 'asc' }],
    });
    return sendSuccess(res, subjects);
  } catch (err) {
    return next(err);
  }
});

router.post(
  '/subjects',
  requireRoles('SUPER_ADMIN', 'DEPARTMENT_ADMIN'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = z
        .object({
          departmentId: z.string().min(1),
          courseId: z.string().min(1),
          name: z.string().min(2),
          code: z.string().min(2),
          category: z.enum(['MAJOR', 'MINOR', 'ELECTIVE', 'GENERIC_ELECTIVE', 'AEC', 'SEC']).default('MAJOR'),
          credits: z.number().int().min(1).max(10).default(4),
          semesterNum: z.number().int().min(1).max(8).default(1),
          hasPractical: z.boolean().default(false),
        })
        .parse(req.body);

      const subject = await prisma.subject.create({
        data: { ...data, code: data.code.toUpperCase() },
      });
      return sendSuccess(res, subject, 'Subject created', 201);
    } catch (err) {
      return next(err);
    }
  }
);

export default router;
