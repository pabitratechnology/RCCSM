import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { prisma } from '../../database/prisma';
import { authenticate } from '../../middlewares/auth.middleware';
import { requireRoles } from '../../middlewares/rbac.middleware';
import { sendSuccess, sendError } from '../../utils/apiResponse';

const router = Router();

router.use(authenticate);

// Student / User submits grievance ticket
router.post('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = z
      .object({
        subject: z.string().min(3),
        category: z.string().min(2),
        message: z.string().min(5),
      })
      .parse(req.body);

    const ticket = await prisma.grievanceTicket.create({
      data: {
        userId: req.user!.id,
        ...data,
      },
    });
    return sendSuccess(res, ticket, 'Grievance ticket submitted', 201);
  } catch (err) {
    return next(err);
  }
});

// List own tickets or all tickets for Super Admin
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const isSuperAdmin = req.user!.roles.includes('SUPER_ADMIN');
    const tickets = await prisma.grievanceTicket.findMany({
      where: isSuperAdmin ? undefined : { userId: req.user!.id },
      include: { user: { select: { firstName: true, lastName: true, email: true } } },
      orderBy: { createdAt: 'desc' },
    });
    return sendSuccess(res, tickets);
  } catch (err) {
    return next(err);
  }
});

router.patch(
  '/:id/status',
  requireRoles('SUPER_ADMIN'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = String(req.params.id);
      const { status } = z.object({ status: z.enum(['OPEN', 'IN_PROGRESS', 'RESOLVED']) }).parse(req.body);
      const existing = await prisma.grievanceTicket.findUnique({ where: { id } });
      if (!existing) return sendError(res, 'Ticket not found', 404);

      const updated = await prisma.grievanceTicket.update({ where: { id }, data: { status } });
      return sendSuccess(res, updated, 'Ticket status updated');
    } catch (err) {
      return next(err);
    }
  }
);

export default router;
