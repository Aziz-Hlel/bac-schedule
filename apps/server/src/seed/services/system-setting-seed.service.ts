import prisma from '@/db';
import type { Prisma } from '@bac/db2/prisma';

class SystemSettingSeedService {
  seed = async (data: Prisma.SystemSettingCreateInput) => {
    // The table has a single row. Existing settings are left as they are, so this is safe to run on every start.
    await prisma.systemSetting.upsert({ where: { id: 1 }, update: {}, create: data });
  };
}

export const systemSettingSeedService = new SystemSettingSeedService();
