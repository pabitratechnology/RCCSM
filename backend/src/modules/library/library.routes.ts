import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { prisma } from '../../database/prisma';
import { authenticate } from '../../middlewares/auth.middleware';
import { requireRoles } from '../../middlewares/rbac.middleware';
import { sendSuccess } from '../../utils/apiResponse';

const router = Router();

router.use(authenticate);

router.get('/books', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const q = req.query.q ? String(req.query.q) : undefined;
    const books = await prisma.libraryBook.findMany({
      where: {
        institutionId: req.user!.institutionId,
        ...(q
          ? {
              OR: [
                { title: { contains: q } },
                { author: { contains: q } },
                { category: { contains: q } },
              ],
            }
          : {}),
      },
      orderBy: { title: 'asc' },
    });
    return sendSuccess(res, books);
  } catch (err) {
    return next(err);
  }
});

router.post(
  '/books',
  requireRoles('SUPER_ADMIN', 'LIBRARY_ADMIN'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = z
        .object({
          isbn: z.string().optional(),
          title: z.string().min(2),
          author: z.string().min(2),
          category: z.string().min(2),
          totalCopies: z.number().int().min(1).default(1),
        })
        .parse(req.body);

      const book = await prisma.libraryBook.create({
        data: {
          institutionId: req.user!.institutionId,
          ...data,
          availableCopies: data.totalCopies,
        },
      });
      return sendSuccess(res, book, 'Book added to library catalogue', 201);
    } catch (err) {
      return next(err);
    }
  }
);

export default router;
