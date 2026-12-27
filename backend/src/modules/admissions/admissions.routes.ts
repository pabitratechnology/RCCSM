import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { prisma } from '../../database/prisma';
import { authenticate } from '../../middlewares/auth.middleware';
import { requireRoles } from '../../middlewares/rbac.middleware';
import { sendSuccess, sendError } from '../../utils/apiResponse';
import { recordAuditLog } from '../../utils/audit';

const router = Router();

router.use(authenticate, requireRoles('SUPER_ADMIN', 'ADMISSION_ADMIN'));

/**
 * @openapi
 * /admissions:
 *   get:
 *     summary: List admission applications with optional status filter
 *     tags: [Admissions]
 */
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const status = req.query.status ? String(req.query.status) : undefined;
    const applications = await prisma.admissionApplication.findMany({
      where: status ? { status: status as never } : undefined,
      orderBy: { submittedAt: 'desc' },
    });
    return sendSuccess(res, applications);
  } catch (err) {
    return next(err);
  }
});

router.patch('/:id/status', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = String(req.params.id);
    const { status, remarks } = z
      .object({
        status: z.enum([
          'SUBMITTED',
          'UNDER_REVIEW',
          'VERIFIED',
          'MERIT_LISTED',
          'ADMITTED',
          'REJECTED',
        ]),
        remarks: z.string().optional(),
      })
      .parse(req.body);

    const existing = await prisma.admissionApplication.findUnique({ where: { id } });
    if (!existing) return sendError(res, 'Admission application not found', 404);

    const updated = await prisma.admissionApplication.update({
      where: { id },
      data: { status, ...(remarks !== undefined ? { remarks } : {}) },
    });

    await recordAuditLog({
      userId: req.user!.id,
      action: `ADMISSION_${status}`,
      entityType: 'AdmissionApplication',
      entityId: updated.id,
      details: { applicationNo: updated.applicationNo, status },
      ipAddress: req.ip,
    });

    return sendSuccess(res, updated, `Application status updated to ${status}`);
  } catch (err) {
    return next(err);
  }
});

export default router;
