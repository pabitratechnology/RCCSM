import { Router, Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { prisma } from '../../database/prisma';
import { env } from '../../config/env';
import { sendSuccess, sendError } from '../../utils/apiResponse';
import { authenticate } from '../../middlewares/auth.middleware';
import { recordAuditLog } from '../../utils/audit';

const router = Router();

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

function signTokens(userId: string) {
  const accessToken = jwt.sign(
    { sub: userId, type: 'access' },
    env.jwtAccessSecret,
    { expiresIn: env.jwtAccessExpiresIn as jwt.SignOptions['expiresIn'] }
  );
  const refreshToken = jwt.sign(
    { sub: userId, type: 'refresh' },
    env.jwtRefreshSecret,
    { expiresIn: env.jwtRefreshExpiresIn as jwt.SignOptions['expiresIn'] }
  );
  return { accessToken, refreshToken };
}

router.post('/login', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = loginSchema.parse(req.body);

    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
      include: {
        userRoles: { include: { role: true } },
        deptAssignments: {
          include: { department: { select: { id: true, name: true, slug: true, code: true } } },
        },
      },
    });

    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return sendError(res, 'Invalid email or password', 401);
    }

    if (user.status !== 'ACTIVE') {
      return sendError(res, `Account is ${user.status.toLowerCase()}`, 403);
    }

    const { accessToken, refreshToken } = signTokens(user.id);
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    await prisma.$transaction([
      prisma.loginSession.create({
        data: {
          userId: user.id,
          refreshToken,
          ipAddress: req.ip,
          userAgent: req.headers['user-agent'],
          expiresAt,
        },
      }),
      prisma.user.update({
        where: { id: user.id },
        data: { lastLoginAt: new Date() },
      }),
    ]);

    await recordAuditLog({
      userId: user.id,
      action: 'LOGIN',
      entityType: 'User',
      entityId: user.id,
      ipAddress: req.ip,
    });

    return sendSuccess(res, {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        roles: user.userRoles.map((ur) => ur.role.name),
        departments: user.deptAssignments.map((da) => da.department),
      },
    });
  } catch (err) {
    return next(err);
  }
});

router.post('/refresh', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { refreshToken } = z.object({ refreshToken: z.string().min(10) }).parse(req.body);

    const decoded = jwt.verify(refreshToken, env.jwtRefreshSecret) as { sub: string; type: string };
    if (decoded.type !== 'refresh') {
      return sendError(res, 'Invalid refresh token', 401);
    }

    const session = await prisma.loginSession.findUnique({ where: { refreshToken } });
    if (!session || session.revokedAt || session.expiresAt < new Date()) {
      return sendError(res, 'Refresh session expired or revoked', 401);
    }

    const tokens = signTokens(decoded.sub);
    await prisma.loginSession.update({
      where: { id: session.id },
      data: { refreshToken: tokens.refreshToken },
    });

    return sendSuccess(res, tokens, 'Token refreshed');
  } catch (err) {
    return next(err);
  }
});

router.get('/me', authenticate, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.id },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        phone: true,
        status: true,
        lastLoginAt: true,
        userRoles: { include: { role: { select: { name: true, displayName: true } } } },
        deptAssignments: {
          include: {
            department: { select: { id: true, name: true, slug: true, code: true, type: true } },
          },
        },
      },
    });

    return sendSuccess(res, {
      ...user,
      roles: user?.userRoles.map((ur) => ur.role.name) ?? [],
      departments: user?.deptAssignments.map((da) => da.department) ?? [],
    });
  } catch (err) {
    return next(err);
  }
});

router.post('/logout-all', authenticate, async (req: Request, res: Response, next: NextFunction) => {
  try {
    await prisma.loginSession.updateMany({
      where: { userId: req.user!.id, revokedAt: null },
      data: { revokedAt: new Date() },
    });
    return sendSuccess(res, null, 'Logged out from all devices');
  } catch (err) {
    return next(err);
  }
});

export default router;
