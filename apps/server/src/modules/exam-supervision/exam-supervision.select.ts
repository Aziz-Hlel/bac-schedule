import type { Prisma } from '@bac/db2/prisma';
import { teacherSummarySelect } from '../teacher/teacher.select';

export const examSupervisionSummarySelect = {
  role: true,
  supervisor: { select: teacherSummarySelect },
} as const satisfies Prisma.ExamSupervisionSelect;

export type ExamSupervisionSummaryRow = Prisma.ExamSupervisionGetPayload<{
  select: typeof examSupervisionSummarySelect;
}>;
