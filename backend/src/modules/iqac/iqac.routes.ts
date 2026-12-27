import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { prisma } from '../../database/prisma';
import { authenticate } from '../../middlewares/auth.middleware';
import { requireRoles } from '../../middlewares/rbac.middleware';
import { sendSuccess } from '../../utils/apiResponse';
import { recordAuditLog } from '../../utils/audit';

const router = Router();

router.use(authenticate, requireRoles('SUPER_ADMIN', 'IQAC_ADMIN'));

router.get('/documents', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const docs = await prisma.iqacDocument.findMany({
      where: { institutionId: req.user!.institutionId },
      orderBy: { createdAt: 'desc' },
    });
    return sendSuccess(res, docs);
  } catch (err) {
    return next(err);
  }
});

router.post('/documents', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = z
      .object({
        criterion: z.string().min(2),
        title: z.string().min(3),
        academicYear: z.string().min(4),
        fileUrl: z.string().optional(),
      })
      .parse(req.body);

    const doc = await prisma.iqacDocument.create({
      data: {
        institutionId: req.user!.institutionId,
        ...data,
      },
    });

    await recordAuditLog({
      userId: req.user!.id,
      action: 'UPLOAD_IQAC_DOCUMENT',
      entityType: 'IqacDocument',
      entityId: doc.id,
      ipAddress: req.ip,
    });

    return sendSuccess(res, doc, 'IQAC/NAAC document recorded', 201);
  } catch (err) {
    return next(err);
  }
});

export default router;
