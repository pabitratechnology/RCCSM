import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { prisma } from '../../database/prisma';
import { authenticate } from '../../middlewares/auth.middleware';
import { requireRoles } from '../../middlewares/rbac.middleware';
import { sendSuccess, sendError } from '../../utils/apiResponse';
import { recordAuditLog } from '../../utils/audit';

const router = Router();

router.use(authenticate, requireRoles('SUPER_ADMIN', 'FINANCE_ADMIN'));

router.get('/summary', async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const [agg, recentPayments] = await Promise.all([
      prisma.invoice.aggregate({
        _sum: { amountDue: true, amountPaid: true },
        _count: { id: true },
      }),
      prisma.payment.findMany({
        take: 15,
        orderBy: { paidAt: 'desc' },
        include: {
          invoice: {
            select: {
              invoiceNo: true,
              student: { select: { registrationNo: true, user: { select: { firstName: true, lastName: true } } } },
            },
          },
        },
      }),
    ]);

    return sendSuccess(res, {
      totalInvoices: agg._count.id,
      totalDue: agg._sum.amountDue ?? 0,
      totalCollected: agg._sum.amountPaid ?? 0,
      recentPayments,
    });
  } catch (err) {
    return next(err);
  }
});

router.get('/invoices', async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const invoices = await prisma.invoice.findMany({
      include: {
        student: {
          select: {
            registrationNo: true,
            user: { select: { firstName: true, lastName: true } },
          },
        },
        feeStructure: { select: { title: true, academicYear: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
    return sendSuccess(res, invoices);
  } catch (err) {
    return next(err);
  }
});

router.post('/payments', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = z
      .object({
        invoiceId: z.string().min(1),
        amount: z.number().positive(),
        method: z.enum(['UPI', 'NEFT', 'CARD', 'CASH']),
        transactionId: z.string().optional(),
      })
      .parse(req.body);

    const invoice = await prisma.invoice.findUnique({ where: { id: data.invoiceId } });
    if (!invoice) return sendError(res, 'Invoice not found', 404);

    const receiptNo = `RCCSM-RCP-${Date.now().toString().slice(-6)}`;
    const newPaid = invoice.amountPaid + data.amount;
    const status = newPaid >= invoice.amountDue ? 'PAID' : 'PARTIAL';

    const payment = await prisma.$transaction(async (tx) => {
      const created = await tx.payment.create({
        data: {
          invoiceId: invoice.id,
          receiptNo,
          amount: data.amount,
          method: data.method,
          transactionId: data.transactionId,
        },
      });
      await tx.invoice.update({
        where: { id: invoice.id },
        data: { amountPaid: newPaid, status },
      });
      return created;
    });

    await recordAuditLog({
      userId: req.user!.id,
      action: 'RECORD_PAYMENT',
      entityType: 'Payment',
      entityId: payment.id,
      details: { receiptNo, amount: data.amount },
      ipAddress: req.ip,
    });

    return sendSuccess(res, payment, 'Payment recorded and receipt generated', 201);
  } catch (err) {
    return next(err);
  }
});

export default router;
