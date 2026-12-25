import prisma from '@/db';
import { adminSeedData } from '../data/shared/admin-seed.data';

class AdminSeedService {
  seed = async () => {
    for (const admin of adminSeedData) {
      // Existing accounts are left as they are, so this is safe to run on every start.
      await prisma.user.upsert({ where: { email: admin.email }, update: {}, create: admin });
    }
  };
}

export const adminSeedService = new AdminSeedService();
