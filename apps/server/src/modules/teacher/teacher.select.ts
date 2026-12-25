import type { Prisma } from '@bac/db2/prisma';

export const teacherSummarySelect = {
  id: true,
  firstName: true,
  lastName: true,
  subject: true,
} as const satisfies Prisma.TeacherSelect;

export type TeacherSummaryRow = Prisma.TeacherGetPayload<{ select: typeof teacherSummarySelect }>;
