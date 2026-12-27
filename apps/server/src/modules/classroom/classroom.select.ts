import type { Prisma, TermEnum } from '@bac/db2/prisma';

export const classroomSummarySelect = {
  id: true,
  name: true,
} as const satisfies Prisma.ClassroomSelect;

export const classroomExamSessionCountsSelect = (term: TermEnum) =>
  ({
    ...classroomSummarySelect,
    examSessions: {
      where: { exam: { term } },
      select: { exam: { select: { major: true } } },
    },
  }) satisfies Prisma.ClassroomSelect;

export type ClassroomSummaryRow = Prisma.ClassroomGetPayload<{ select: typeof classroomSummarySelect }>;

export type ClassroomExamSessionCountsRow = Prisma.ClassroomGetPayload<{
  select: ReturnType<typeof classroomExamSessionCountsSelect>;
}>;
