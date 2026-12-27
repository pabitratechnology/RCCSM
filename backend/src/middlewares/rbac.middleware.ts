import { NextFunction, Request, Response } from 'express';
import { prisma } from '../database/prisma';
import { sendError } from '../utils/apiResponse';

/**
 * Requires the authenticated user to hold at least one of the allowed roles.
 */
export function requireRoles(...allowedRoles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return sendError(res, 'Authentication required', 401);
    }

    const hasRole = req.user.roles.some((role) => allowedRoles.includes(role));
    if (!hasRole) {
      return sendError(res, 'Forbidden: insufficient role permissions', 403);
    }

    return next();
  };
}

/**
 * Enforces strict department-level isolation.
 * SUPER_ADMIN can access any department.
 * DEPARTMENT_ADMIN (and other scoped roles) can only access departments explicitly assigned to them.
 */
export async function requireDepartmentAccess(
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (!req.user) {
    return sendError(res, 'Authentication required', 401);
  }

  if (req.user.roles.includes('SUPER_ADMIN')) {
    return next();
  }

  const rawDeptParam = req.params.departmentId || req.params.slug;
  const deptParam = Array.isArray(rawDeptParam) ? rawDeptParam[0] : rawDeptParam;
  if (!deptParam) {
    return sendError(res, 'Department identifier is required', 400);
  }

  const department = await prisma.department.findFirst({
    where: {
      institutionId: req.user.institutionId,
      OR: [{ id: deptParam }, { slug: deptParam }],
    },
    select: { id: true },
  });

  if (!department) {
    return sendError(res, 'Department not found', 404);
  }

  if (!req.user.departmentIds.includes(department.id)) {
    return sendError(
      res,
      'Forbidden: you do not have access to this department',
      403
    );
  }

  return next();
}
