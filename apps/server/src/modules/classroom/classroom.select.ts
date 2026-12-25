import type { Prisma } from '@bac/db2/prisma';

export const classroomSummarySelect = {
  id: true,
  name: true,
} as const satisfies Prisma.ClassroomSelect;

export type ClassroomSummaryRow = Prisma.ClassroomGetPayload<{ select: typeof classroomSummarySelect }>;
