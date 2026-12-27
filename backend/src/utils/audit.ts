import { prisma } from '../database/prisma';

interface AuditInput {
  userId?: string;
  action: string;
  entityType: string;
  entityId?: string;
  details?: Record<string, unknown>;
  ipAddress?: string;
}

export async function recordAuditLog(input: AuditInput) {
  try {
    await prisma.auditLog.create({
      data: {
        userId: input.userId,
        action: input.action,
        entityType: input.entityType,
        entityId: input.entityId,
        details: input.details ? (input.details as object) : undefined,
        ipAddress: input.ipAddress,
      },
    });
  } catch (err) {
    console.error('Failed to record audit log:', err);
  }
}
