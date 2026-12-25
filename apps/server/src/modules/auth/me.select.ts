import type { Prisma } from '@bac/db2/prisma';
import { profileSummarySelect } from '../profile/profile.select';
import { schoolSummarySelect } from '../school/school.select';
import { userSummarySelect } from '../users/user.select';

export const meSelect = {
  ...userSummarySelect,
  profile: { select: profileSummarySelect },
  ownedSchool: { select: schoolSummarySelect },
} as const satisfies Prisma.UserSelect;

export type MeRow = Prisma.UserGetPayload<{ select: typeof meSelect }>;
