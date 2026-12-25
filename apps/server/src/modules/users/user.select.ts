import type { Prisma } from '@bac/db2/prisma';

export const userSummarySelect = {
  id: true,
  email: true,
  role: true,
  suggestedUsername: true,
} as const satisfies Prisma.UserSelect;

export type UserSummaryRow = Prisma.UserGetPayload<{ select: typeof userSummarySelect }>;
