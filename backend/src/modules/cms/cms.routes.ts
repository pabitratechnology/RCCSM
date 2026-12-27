import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { prisma } from '../../database/prisma';
import { authenticate } from '../../middlewares/auth.middleware';
import { requireRoles } from '../../middlewares/rbac.middleware';
import { sendSuccess } from '../../utils/apiResponse';
import { recordAuditLog } from '../../utils/audit';

const router = Router();

router.use(authenticate, requireRoles('SUPER_ADMIN', 'CMS_ADMIN'));

router.get('/pages', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const pages = await prisma.cmsPage.findMany({
      where: { institutionId: req.user!.institutionId },
      orderBy: { updatedAt: 'desc' },
    });
    return sendSuccess(res, pages);
  } catch (err) {
    return next(err);
  }
});

router.post('/pages', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = z
      .object({
        slug: z.string().min(2),
        title: z.string().min(2),
        content: z.string().min(5),
        metaTitle: z.string().optional(),
        metaDescription: z.string().optional(),
        status: z.enum(['DRAFT', 'REVIEW', 'PUBLISHED', 'ARCHIVED']).default('DRAFT'),
      })
      .parse(req.body);

    const page = await prisma.cmsPage.upsert({
      where: {
        institutionId_slug: {
          institutionId: req.user!.institutionId,
          slug: data.slug,
        },
      },
      update: {
        title: data.title,
        content: data.content,
        metaTitle: data.metaTitle,
        metaDescription: data.metaDescription,
        status: data.status,
      },
      create: {
        institutionId: req.user!.institutionId,
        ...data,
      },
    });

    await recordAuditLog({
      userId: req.user!.id,
      action: 'UPSERT_CMS_PAGE',
      entityType: 'CmsPage',
      entityId: page.id,
      details: { slug: page.slug, status: page.status },
      ipAddress: req.ip,
    });

    return sendSuccess(res, page, 'CMS page saved', 201);
  } catch (err) {
    return next(err);
  }
});

router.post('/notices', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = z
      .object({
        title: z.string().min(3),
        content: z.string().min(5),
        scope: z.enum(['PUBLIC', 'COLLEGE_WIDE', 'DEPARTMENT', 'STUDENT_ONLY', 'FACULTY_ONLY']).default('PUBLIC'),
        isPinned: z.boolean().default(false),
      })
      .parse(req.body);

    const notice = await prisma.notice.create({
      data: {
        institutionId: req.user!.institutionId,
        createdById: req.user!.id,
        ...data,
      },
    });

    return sendSuccess(res, notice, 'Notice published', 201);
  } catch (err) {
    return next(err);
  }
});

export default router;
