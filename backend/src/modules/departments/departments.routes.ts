import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { prisma } from '../../database/prisma';
import { authenticate } from '../../middlewares/auth.middleware';
import { requireRoles, requireDepartmentAccess } from '../../middlewares/rbac.middleware';
import { sendSuccess, sendError } from '../../utils/apiResponse';
import { recordAuditLog } from '../../utils/audit';

const router = Router();

router.use(authenticate);

// List departments accessible to the current user
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const isSuperAdmin = req.user!.roles.includes('SUPER_ADMIN');
    const departments = await prisma.department.findMany({
      where: {
        institutionId: req.user!.institutionId,
        ...(isSuperAdmin ? {} : { id: { in: req.user!.departmentIds } }),
      },
      include: {
        _count: { select: { students: true, faculty: true, subjects: true } },
      },
      orderBy: { name: 'asc' },
    });

    return sendSuccess(res, departments);
  } catch (err) {
    return next(err);
  }
});

// Dynamic Department Admin Dashboard (enforces strict department isolation)
router.get(
  '/:slug/dashboard',
  requireRoles('SUPER_ADMIN', 'DEPARTMENT_ADMIN'),
  requireDepartmentAccess,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const slug = String(req.params.slug);
      const department = await prisma.department.findFirst({
        where: {
          institutionId: req.user!.institutionId,
          OR: [{ slug }, { id: slug }],
        },
        include: {
          _count: {
            select: {
              students: true,
              faculty: true,
              subjects: true,
              notices: true,
              exams: true,
            },
          },
          subjects: {
            include: { course: { select: { name: true, code: true } } },
            orderBy: { semesterNum: 'asc' },
          },
          faculty: {
            include: { user: { select: { firstName: true, lastName: true, email: true } } },
          },
          students: {
            take: 25,
            include: {
              user: { select: { firstName: true, lastName: true, email: true } },
              batch: { select: { name: true } },
            },
          },
          notices: {
            take: 10,
            orderBy: { publishedAt: 'desc' },
          },
        },
      });

      if (!department) {
        return sendError(res, 'Department not found', 404);
      }

      return sendSuccess(res, department);
    } catch (err) {
      return next(err);
    }
  }
);

// Publish Department Notice
router.post(
  '/:slug/notices',
  requireRoles('SUPER_ADMIN', 'DEPARTMENT_ADMIN'),
  requireDepartmentAccess,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { title, content, isPinned } = z
        .object({
          title: z.string().min(3),
          content: z.string().min(5),
          isPinned: z.boolean().optional(),
        })
        .parse(req.body);

      const slug = String(req.params.slug);
      const department = await prisma.department.findFirst({
        where: {
          institutionId: req.user!.institutionId,
          OR: [{ slug }, { id: slug }],
        },
      });

      if (!department) return sendError(res, 'Department not found', 404);

      const notice = await prisma.notice.create({
        data: {
          institutionId: req.user!.institutionId,
          departmentId: department.id,
          createdById: req.user!.id,
          title,
          content,
          scope: 'DEPARTMENT',
          isPinned: isPinned ?? false,
        },
      });

      await recordAuditLog({
        userId: req.user!.id,
        action: 'PUBLISH_DEPARTMENT_NOTICE',
        entityType: 'Notice',
        entityId: notice.id,
        details: { departmentId: department.id, title },
        ipAddress: req.ip,
      });

      return sendSuccess(res, notice, 'Department notice published', 201);
    } catch (err) {
      return next(err);
    }
  }
);

export default router;
