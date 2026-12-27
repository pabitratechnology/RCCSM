import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { prisma } from '../database/prisma';
import { sendError } from '../utils/apiResponse';

export interface AuthenticatedUser {
  id: string;
  institutionId: string;
  email: string;
  firstName: string;
  lastName: string;
  roles: string[];
  departmentIds: string[];
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}

interface JwtPayload {
  sub: string;
  type: 'access' | 'refresh';
}

export async function authenticate(req: Request, res: Response, next: NextFunction) {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;

    if (!token) {
      return sendError(res, 'Authentication required', 401);
    }

    const decoded = jwt.verify(token, env.jwtAccessSecret) as JwtPayload;
    if (!decoded?.sub || decoded.type !== 'access') {
      return sendError(res, 'Invalid access token', 401);
    }

    const user = await prisma.user.findUnique({
      where: { id: decoded.sub },
      include: {
        userRoles: { include: { role: true } },
        deptAssignments: { select: { departmentId: true } },
      },
    });

    if (!user) {
      return sendError(res, 'User account not found', 401);
    }

    if (user.status !== 'ACTIVE') {
      return sendError(res, `Account is ${user.status.toLowerCase()}. Contact Super Admin.`, 403);
    }

    req.user = {
      id: user.id,
      institutionId: user.institutionId,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      roles: user.userRoles.map((ur) => ur.role.name),
      departmentIds: user.deptAssignments.map((da) => da.departmentId),
    };

    return next();
  } catch {
    return sendError(res, 'Invalid or expired token', 401);
  }
}
