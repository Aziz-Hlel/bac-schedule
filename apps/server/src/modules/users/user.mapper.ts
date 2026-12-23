import type { UserRes } from '@bac/contracts2/schemas/user/user.res';
import type { User } from '@bac/db2/prisma';

export class UserMapper {
  static toRes = (user: User): UserRes => ({
    id: user.id,
    email: user.email,
    role: user.role,
    username: user.username,
    isEmailVerified: user.isEmailVerified,
    status: user.status,
    createdAt: user.createdAt.toISOString(),
    updatedAt: user.updatedAt.toISOString(),
  });
}
