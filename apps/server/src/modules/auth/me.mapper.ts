import type { MeRes } from '@bac/contracts2/schemas/auth/me.res';
import type { Prisma } from '@bac/db2/prisma';
import { ProfileMapper } from '../profile/profile.mapper';
import { UserMapper } from '../users/user.mapper';

export const meInclude = {
  profile: true,
} as const satisfies Prisma.UserInclude;

type MeUser = Prisma.UserGetPayload<{ include: typeof meInclude }>;

export class MeMapper {
  static toRes = (user: MeUser): MeRes => ({
    user: UserMapper.toRes(user),
    profile: user.profile ? ProfileMapper.toRes(user.profile) : null,
  });
}
