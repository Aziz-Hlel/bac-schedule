import type { Prisma } from '@bac/db2/prisma';
import { examSupervisionSummarySelect } from '../exam-supervision/exam-supervision.select';
import { examSummarySelect } from '../exam/exam.select';

export const examSessionSummarySelect = {
  id: true,
  exam: { select: examSummarySelect },
  supervisions: { select: examSupervisionSummarySelect, orderBy: { role: 'asc' } },
} as const satisfies Prisma.ExamSessionSelect;

export type ExamSessionSummaryRow = Prisma.ExamSessionGetPayload<{ select: typeof examSessionSummarySelect }>;
