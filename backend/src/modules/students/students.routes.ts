import { Router, Request, Response, NextFunction } from 'express';
import { prisma } from '../../database/prisma';
import { authenticate } from '../../middlewares/auth.middleware';
import { requireRoles } from '../../middlewares/rbac.middleware';
import { sendSuccess, sendError } from '../../utils/apiResponse';

const router = Router();

router.use(authenticate);

// Student Portal: Personalized Dashboard (strictly scoped to req.user!.id)
router.get('/me/dashboard', requireRoles('STUDENT'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const student = await prisma.student.findUnique({
      where: { userId: req.user!.id },
      include: {
        user: { select: { firstName: true, lastName: true, email: true, phone: true } },
        department: { select: { id: true, name: true, slug: true, code: true } },
        course: { select: { name: true, code: true, level: true } },
        batch: { select: { name: true, admissionYear: true } },
        invoices: { orderBy: { dueDate: 'asc' } },
        results: {
          where: { status: 'PUBLISHED' },
          include: { exam: { select: { title: true, examType: true } } },
        },
      },
    });

    if (!student) {
      return sendError(res, 'Student profile not found', 404);
    }

    const [totalAttendance, presentAttendance, notices] = await Promise.all([
      prisma.attendanceRecord.count({ where: { studentId: student.id } }),
      prisma.attendanceRecord.count({ where: { studentId: student.id, status: 'PRESENT' } }),
      prisma.notice.findMany({
        where: {
          institutionId: req.user!.institutionId,
          OR: [
            { scope: { in: ['PUBLIC', 'COLLEGE_WIDE', 'STUDENT_ONLY'] } },
            { departmentId: student.departmentId },
          ],
        },
        take: 10,
        orderBy: { publishedAt: 'desc' },
      }),
    ]);

    const attendancePercentage =
      totalAttendance > 0 ? Math.round((presentAttendance / totalAttendance) * 100) : 100;

    return sendSuccess(res, {
      profile: student,
      attendance: {
        totalClasses: totalAttendance,
        attendedClasses: presentAttendance,
        percentage: attendancePercentage,
      },
      notices,
    });
  } catch (err) {
    return next(err);
  }
});

// Admin list of students (Super Admin sees all; Dept Admin sees only assigned departments)
router.get('/', requireRoles('SUPER_ADMIN', 'DEPARTMENT_ADMIN'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const isSuperAdmin = req.user!.roles.includes('SUPER_ADMIN');
    const students = await prisma.student.findMany({
      where: isSuperAdmin ? {} : { departmentId: { in: req.user!.departmentIds } },
      include: {
        user: { select: { firstName: true, lastName: true, email: true, status: true } },
        department: { select: { id: true, name: true, code: true } },
        course: { select: { name: true, code: true } },
        batch: { select: { name: true } },
      },
      orderBy: { registrationNo: 'asc' },
    });

    return sendSuccess(res, students);
  } catch (err) {
    return next(err);
  }
});

export default router;
