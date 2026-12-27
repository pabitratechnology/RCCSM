import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { prisma } from '../../database/prisma';
import { sendSuccess, sendError } from '../../utils/apiResponse';

const router = Router();

// Public Institution Overview
router.get('/overview', async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const [institution, departments, courses, notices, events] = await Promise.all([
      prisma.institution.findFirst({
        select: {
          name: true,
          shortName: true,
          address: true,
          district: true,
          state: true,
          website: true,
          email: true,
          phone: true,
          established: true,
        },
      }),
      prisma.department.findMany({
        where: { isActive: true, displayPublic: true },
        select: {
          id: true,
          name: true,
          slug: true,
          code: true,
          type: true,
          hodName: true,
          description: true,
          _count: { select: { faculty: true, subjects: true } },
        },
        orderBy: { name: 'asc' },
      }),
      prisma.course.findMany({
        where: { isActive: true },
        select: {
          id: true,
          name: true,
          code: true,
          level: true,
          durationYears: true,
          description: true,
        },
      }),
      prisma.notice.findMany({
        where: { scope: { in: ['PUBLIC', 'COLLEGE_WIDE'] } },
        take: 8,
        orderBy: [{ isPinned: 'desc' }, { publishedAt: 'desc' }],
        select: {
          id: true,
          title: true,
          content: true,
          scope: true,
          isPinned: true,
          publishedAt: true,
        },
      }),
      prisma.event.findMany({
        where: { isPublic: true },
        take: 6,
        orderBy: { startDate: 'asc' },
      }),
    ]);

    return sendSuccess(res, {
      institution,
      departments,
      courses,
      notices,
      events,
    });
  } catch (err) {
    return next(err);
  }
});

// Public SEO-friendly Department Detail
router.get('/departments/:slug', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const slug = String(req.params.slug);
    const department = await prisma.department.findFirst({
      where: { slug, isActive: true, displayPublic: true },
      include: {
        faculty: {
          where: { displayPublic: true },
          include: { user: { select: { firstName: true, lastName: true } } },
        },
        subjects: {
          select: { name: true, code: true, credits: true, semesterNum: true },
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
});

// Public Admission Enquiry Submission
const enquirySchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(8),
  courseCode: z.string().min(2),
  previousPercentage: z.number().min(0).max(100).optional(),
  streamPreference: z.string().optional(),
  remarks: z.string().max(1000).optional(),
});

router.post('/admission-enquiry', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const payload = enquirySchema.parse(req.body);
    const applicationNo = `RCCSM-ENQ-${Date.now().toString().slice(-6)}`;

    const application = await prisma.admissionApplication.create({
      data: {
        applicationNo,
        fullName: payload.fullName,
        email: payload.email,
        phone: payload.phone,
        courseCode: payload.courseCode,
        previousPercentage: payload.previousPercentage,
        streamPreference: payload.streamPreference,
        remarks: payload.remarks,
      },
    });

    return sendSuccess(res, application, 'Admission enquiry submitted successfully', 201);
  } catch (err) {
    return next(err);
  }
});

export default router;
