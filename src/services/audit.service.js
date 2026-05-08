import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export const logAction = async (userId, action, targetId, metadata = {}) => {
  try {
    return await prisma.auditLog.create({
      data: { userId, action, targetId, metadata }
    });
  } catch (error) {
    console.error('Audit Log Error:', error);
  }
};
