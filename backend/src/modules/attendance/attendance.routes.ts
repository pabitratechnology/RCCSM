import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { prisma } from '../../database/prisma';
import { authenticate } from '../../middlewares/auth.middleware';
import { requireRoles } from '../../middlewares/rbac.middleware';
import { sendSuccess, sendError } from '../../utils/apiResponse';

const router = Router();

router.use(authenticate);

// Create attendance session and mark student records in a transaction
router.post(
  '/sessions',
  requireRoles('SUPER_ADMIN', 'DEPARTMENT_ADMIN', 'FACULTY'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = z
        .object({
          departmentId: z.string().min(1),
          subjectId: z.string().min(1),
          facultyId: z.string().min(1),
          sessionDate: z.string(),
          topic: z.string().optional(),
          sessionType: z.enum(['LECTURE', 'PRACTICAL', 'TUTORIAL']).default('LECTURE'),
          records: z.array(
            z.object({
              studentId: z.string().min(1),
              status: z.enum(['PRESENT', 'ABSENT', 'LATE', 'EXCUSED']),
            })
          ),
        })
        .parse(req.body);

      const session = await prisma.$transaction(async (tx) => {
        const created = await tx.attendanceSession.create({
          data: {
            departmentId: data.departmentId,
            subjectId: data.subjectId,
            facultyId: data.facultyId,
            sessionDate: new Date(data.sessionDate),
            topic: data.topic,
            sessionType: data.sessionType,
          },
        });

        if (data.records.length > 0) {
          await tx.attendanceRecord.createMany({
            data: data.records.map((r) => ({
              sessionId: created.id,
              studentId: r.studentId,
              status: r.status,
            })),
          });
        }

        return created;
      });

      return sendSuccess(res, session, 'Attendance recorded', 201);
    } catch (err) {
      return next(err);
    }
  }
);

router.get(
  '/sessions',
  requireRoles('SUPER_ADMIN', 'DEPARTMENT_ADMIN', 'FACULTY'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const departmentId = req.query.departmentId ? String(req.query.departmentId) : undefined;
      const isSuperAdmin = req.user!.roles.includes('SUPER_ADMIN');
      if (!isSuperAdmin && departmentId && !req.user!.departmentIds.includes(departmentId)) {
        return sendError(res, 'Forbidden: department access denied', 403);
      }

      const sessions = await prisma.attendanceSession.findMany({
        where: departmentId
          ? { departmentId }
          : isSuperAdmin
          ? undefined
          : { departmentId: { in: req.user!.departmentIds } },
        include: {
          subject: { select: { name: true, code: true } },
          _count: { select: { records: true } },
        },
        orderBy: { sessionDate: 'desc' },
        take: 50,
      });

      return sendSuccess(res, sessions);
    } catch (err) {
      return next(err);
    }
  }
);

export default router;
