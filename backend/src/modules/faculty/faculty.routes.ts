import { Router, Request, Response, NextFunction } from 'express';
import { prisma } from '../../database/prisma';
import { authenticate } from '../../middlewares/auth.middleware';
import { requireRoles } from '../../middlewares/rbac.middleware';
import { sendSuccess, sendError } from '../../utils/apiResponse';

const router = Router();

router.use(authenticate);

// Faculty Portal Dashboard
router.get('/me/dashboard', requireRoles('FACULTY'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const faculty = await prisma.faculty.findUnique({
      where: { userId: req.user!.id },
      include: {
        user: { select: { firstName: true, lastName: true, email: true, phone: true } },
        department: { select: { id: true, name: true, slug: true, code: true } },
        assignments: {
          include: {
            subject: {
              include: { course: { select: { name: true, code: true } } },
            },
          },
        },
      },
    });

    if (!faculty) {
      return sendError(res, 'Faculty profile not found', 404);
    }

    const notices = await prisma.notice.findMany({
      where: {
        institutionId: req.user!.institutionId,
        OR: [
          { scope: { in: ['PUBLIC', 'COLLEGE_WIDE', 'FACULTY_ONLY'] } },
          { departmentId: faculty.departmentId },
        ],
      },
      take: 10,
      orderBy: { publishedAt: 'desc' },
    });

    return sendSuccess(res, {
      profile: faculty,
      notices,
    });
  } catch (err) {
    return next(err);
  }
});

// Admin list of faculty (Super Admin sees all; Dept Admin sees only assigned departments)
router.get('/', requireRoles('SUPER_ADMIN', 'DEPARTMENT_ADMIN'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const isSuperAdmin = req.user!.roles.includes('SUPER_ADMIN');
    const facultyList = await prisma.faculty.findMany({
      where: isSuperAdmin ? {} : { departmentId: { in: req.user!.departmentIds } },
      include: {
        user: { select: { firstName: true, lastName: true, email: true, status: true } },
        department: { select: { id: true, name: true, code: true } },
      },
      orderBy: { employeeCode: 'asc' },
    });

    return sendSuccess(res, facultyList);
  } catch (err) {
    return next(err);
  }
});

export default router;
