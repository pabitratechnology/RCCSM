import { Router, Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { prisma } from '../../database/prisma';
import { authenticate } from '../../middlewares/auth.middleware';
import { requireRoles } from '../../middlewares/rbac.middleware';
import { sendSuccess, sendError } from '../../utils/apiResponse';
import { recordAuditLog } from '../../utils/audit';

const router = Router();

router.use(authenticate, requireRoles('SUPER_ADMIN'));

// Master Dashboard Overview
router.get('/dashboard', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const institutionId = req.user!.institutionId;

    const [
      totalStudents,
      totalFaculty,
      totalDepartments,
      activeDepartments,
      totalCourses,
      pendingAdmissions,
      invoicesAgg,
      recentAuditLogs,
      departmentStats,
    ] = await Promise.all([
      prisma.student.count({ where: { department: { institutionId } } }),
      prisma.faculty.count({ where: { department: { institutionId } } }),
      prisma.department.count({ where: { institutionId } }),
      prisma.department.count({ where: { institutionId, isActive: true } }),
      prisma.course.count({ where: { institutionId, isActive: true } }),
      prisma.admissionApplication.count({ where: { status: { in: ['SUBMITTED', 'UNDER_REVIEW'] } } }),
      prisma.invoice.aggregate({
        _sum: { amountDue: true, amountPaid: true },
      }),
      prisma.auditLog.findMany({
        take: 10,
        orderBy: { createdAt: 'desc' },
        include: { user: { select: { firstName: true, lastName: true, email: true } } },
      }),
      prisma.department.findMany({
        where: { institutionId },
        select: {
          id: true,
          name: true,
          slug: true,
          code: true,
          type: true,
          isActive: true,
          hodName: true,
          _count: { select: { students: true, faculty: true, subjects: true } },
        },
        orderBy: { name: 'asc' },
      }),
    ]);

    return sendSuccess(res, {
      metrics: {
        totalStudents,
        totalFaculty,
        totalDepartments,
        activeDepartments,
        totalCourses,
        pendingAdmissions,
        totalFeesDue: invoicesAgg._sum.amountDue ?? 0,
        totalFeesCollected: invoicesAgg._sum.amountPaid ?? 0,
      },
      departments: departmentStats,
      recentAuditLogs,
    });
  } catch (err) {
    return next(err);
  }
});

// Dynamic Department Generator: Create a new department
const createDeptSchema = z.object({
  name: z.string().min(2),
  code: z.string().min(2).max(12),
  type: z.enum(['SCIENCE', 'ARTS', 'COMMERCE', 'COMPUTER_APPLICATIONS', 'ADMINISTRATIVE']),
  hodName: z.string().optional(),
  hodEmail: z.string().email().optional().or(z.literal('')),
  description: z.string().optional(),
  displayPublic: z.boolean().optional(),
});

router.post('/departments', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const payload = createDeptSchema.parse(req.body);
    const slug = payload.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const dept = await prisma.department.create({
      data: {
        institutionId: req.user!.institutionId,
        name: payload.name,
        slug,
        code: payload.code.toUpperCase(),
        type: payload.type,
        hodName: payload.hodName,
        hodEmail: payload.hodEmail || null,
        description: payload.description,
        displayPublic: payload.displayPublic ?? true,
      },
    });

    await recordAuditLog({
      userId: req.user!.id,
      action: 'CREATE_DEPARTMENT',
      entityType: 'Department',
      entityId: dept.id,
      details: { name: dept.name, slug: dept.slug, code: dept.code },
      ipAddress: req.ip,
    });

    return sendSuccess(res, dept, 'Department created and dynamic admin panel provisioned', 201);
  } catch (err) {
    return next(err);
  }
});

// Toggle Department Active Status
router.patch('/departments/:id/toggle', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = String(req.params.id);
    const dept = await prisma.department.findUnique({ where: { id } });
    if (!dept) return sendError(res, 'Department not found', 404);

    const updated = await prisma.department.update({
      where: { id: dept.id },
      data: { isActive: !dept.isActive },
    });

    await recordAuditLog({
      userId: req.user!.id,
      action: updated.isActive ? 'ACTIVATE_DEPARTMENT' : 'DEACTIVATE_DEPARTMENT',
      entityType: 'Department',
      entityId: dept.id,
      ipAddress: req.ip,
    });

    return sendSuccess(res, updated, 'Department status updated');
  } catch (err) {
    return next(err);
  }
});

// Create & Assign Department Administrator
const createDeptAdminSchema = z.object({
  email: z.string().email(),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  password: z.string().min(8),
  departmentId: z.string().min(1),
  canEdit: z.boolean().default(true),
  canManageAttendance: z.boolean().default(true),
  canManageExams: z.boolean().default(true),
  canPublishNotices: z.boolean().default(true),
});

router.post('/department-admins', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = createDeptAdminSchema.parse(req.body);
    const deptAdminRole = await prisma.role.findUnique({ where: { name: 'DEPARTMENT_ADMIN' } });
    if (!deptAdminRole) return sendError(res, 'DEPARTMENT_ADMIN role not initialized', 500);

    const passwordHash = await bcrypt.hash(data.password, 10);

    const user = await prisma.$transaction(async (tx) => {
      const created = await tx.user.create({
        data: {
          institutionId: req.user!.institutionId,
          email: data.email.toLowerCase(),
          firstName: data.firstName,
          lastName: data.lastName,
          passwordHash,
        },
      });

      await tx.userRole.create({
        data: { userId: created.id, roleId: deptAdminRole.id },
      });

      await tx.departmentAdminAssignment.create({
        data: {
          userId: created.id,
          departmentId: data.departmentId,
          canEdit: data.canEdit,
          canManageAttendance: data.canManageAttendance,
          canManageExams: data.canManageExams,
          canPublishNotices: data.canPublishNotices,
        },
      });

      return created;
    });

    await recordAuditLog({
      userId: req.user!.id,
      action: 'CREATE_DEPARTMENT_ADMIN',
      entityType: 'User',
      entityId: user.id,
      details: { email: user.email, departmentId: data.departmentId },
      ipAddress: req.ip,
    });

    return sendSuccess(
      res,
      { id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName },
      'Department administrator created and assigned',
      201
    );
  } catch (err) {
    return next(err);
  }
});

// List Users with Roles & Department Assignments
router.get('/users', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await prisma.user.findMany({
      where: { institutionId: req.user!.institutionId },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        status: true,
        lastLoginAt: true,
        userRoles: { include: { role: { select: { name: true, displayName: true } } } },
        deptAssignments: {
          include: { department: { select: { id: true, name: true, slug: true } } },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return sendSuccess(res, users);
  } catch (err) {
    return next(err);
  }
});

// Suspend or Activate User Account
router.patch('/users/:id/status', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = String(req.params.id);
    const { status } = z.object({ status: z.enum(['ACTIVE', 'SUSPENDED', 'INACTIVE']) }).parse(req.body);
    if (id === req.user!.id && status !== 'ACTIVE') {
      return sendError(res, 'Cannot suspend your own Super Admin account', 400);
    }

    const updated = await prisma.user.update({
      where: { id },
      data: { status },
      select: { id: true, email: true, status: true },
    });

    if (status !== 'ACTIVE') {
      await prisma.loginSession.updateMany({
        where: { userId: updated.id, revokedAt: null },
        data: { revokedAt: new Date() },
      });
    }

    await recordAuditLog({
      userId: req.user!.id,
      action: `USER_STATUS_${status}`,
      entityType: 'User',
      entityId: updated.id,
      ipAddress: req.ip,
    });

    return sendSuccess(res, updated, `User status updated to ${status}`);
  } catch (err) {
    return next(err);
  }
});

// Audit Logs
router.get('/audit-logs', async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const logs = await prisma.auditLog.findMany({
      take: 100,
      orderBy: { createdAt: 'desc' },
      include: { user: { select: { firstName: true, lastName: true, email: true } } },
    });
    return sendSuccess(res, logs);
  } catch (err) {
    return next(err);
  }
});

export default router;
