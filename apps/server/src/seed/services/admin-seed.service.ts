import prisma from '@/db';
import type { Prisma } from '@bac/db2/prisma';

class AdminSeedService {
  seed = async (data: readonly (Prisma.UserCreateInput & { id: string })[]) => {
    // Existing accounts are left as they are, so this is safe to run on every start.
    for (const admin of data) {
      await prisma.user.upsert({ where: { id: admin.id }, update: {}, create: admin });
    }
  };
}

export const adminSeedService = new AdminSeedService();
