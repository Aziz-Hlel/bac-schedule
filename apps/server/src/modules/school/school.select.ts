import type { Prisma } from '@bac/db2/prisma';

export const schoolSummarySelect = {
  id: true,
  name: true,
  city: true,
} as const satisfies Prisma.SchoolSelect;

export type SchoolSummaryRow = Prisma.SchoolGetPayload<{ select: typeof schoolSummarySelect }>;
