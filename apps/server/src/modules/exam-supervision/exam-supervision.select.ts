import type { Prisma } from '@bac/db2/prisma';
import { classroomSummarySelect } from '../classroom/classroom.select';
import { examSummarySelect } from '../exam/exam.select';
import { teacherSummarySelect } from '../teacher/teacher.select';

export const examSupervisionSummarySelect = {
  role: true,
  supervisor: { select: teacherSummarySelect },
} as const satisfies Prisma.ExamSupervisionSelect;

export const teacherSupervisionSelect = {
  id: true,
  role: true,
  examSession: {
    select: {
      classroom: { select: classroomSummarySelect },
      exam: { select: examSummarySelect },
    },
  },
} as const satisfies Prisma.ExamSupervisionSelect;

export type ExamSupervisionSummaryRow = Prisma.ExamSupervisionGetPayload<{
  select: typeof examSupervisionSummarySelect;
}>;

export type TeacherSupervisionRow = Prisma.ExamSupervisionGetPayload<{ select: typeof teacherSupervisionSelect }>;
