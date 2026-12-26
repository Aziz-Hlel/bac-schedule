import type { Prisma } from '@bac/db2/prisma';

export const examSummarySelect = {
  id: true,
  major: true,
  subject: true,
  term: true,
  date: true,
  startTime: true,
  endTime: true,
} as const satisfies Prisma.ExamSelect;

export type ExamSummaryRow = Prisma.ExamGetPayload<{ select: typeof examSummarySelect }>;
