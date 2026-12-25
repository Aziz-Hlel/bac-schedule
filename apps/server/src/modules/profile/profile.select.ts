import type { Prisma } from '@bac/db2/prisma';

export const profileSummarySelect = {
  id: true,
  username: true,
} as const satisfies Prisma.ProfileSelect;

export type ProfileSummaryRow = Prisma.ProfileGetPayload<{ select: typeof profileSummarySelect }>;
