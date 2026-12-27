import prisma from '@/db';
import { passwordService } from '@/modules/auth/password.service';
import type { Prisma } from '@bac/db2/prisma';

class AdminSeedService {
  seed = async (data: readonly (Prisma.UserCreateInput & { id: string })[]) => {
    // Existing accounts are left as they are, so this is safe to run on every start.
    for (const admin of data) {
      await prisma.user.upsert({ where: { id: admin.id }, update: {}, create: admin });
    }
  };

  /** Only fills in missing passwords, it never replaces one. */
  setMissingPasswords = async (ids: string[], password: string) => {
    const where: Prisma.UserWhereInput = { id: { in: ids }, password: null };
    if ((await prisma.user.count({ where })) === 0) return;

    const hashedPassword = await passwordService.hashPassword(password);
    await prisma.user.updateMany({ where, data: { password: hashedPassword } });
  };
}

export const adminSeedService = new AdminSeedService();
