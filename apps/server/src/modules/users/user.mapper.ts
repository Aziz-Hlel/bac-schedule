import type { UserSummaryRes } from '@bac/contracts2/schemas/user/user-summary.res';
import type { UserRes } from '@bac/contracts2/schemas/user/user.res';
import type { User } from '@bac/db2/prisma';
import type { UserSummaryRow } from './user.select';

export class UserMapper {
  static toRes = (user: User): UserRes => ({
    id: user.id,
    email: user.email,
    role: user.role,
    suggestedUsername: user.suggestedUsername,
    isEmailVerified: user.isEmailVerified,
    status: user.status,
    createdAt: user.createdAt.toISOString(),
    updatedAt: user.updatedAt.toISOString(),
  });

  static toSummaryRes = (user: UserSummaryRow): UserSummaryRes => ({
    id: user.id,
    email: user.email,
    role: user.role,
    suggestedUsername: user.suggestedUsername,
  });
}
