import { z } from 'zod';
import { examSupervisionBaseSchema } from '../../base/exam-supervision.base-schema';
import { teacherSummaryResSchema } from '../teacher/teacher-summary.res';

/** A supervisor and their role, for nesting in an exam session. */
export const examSupervisionSummaryResSchema = z
  .object({
    role: examSupervisionBaseSchema.role,
    supervisor: teacherSummaryResSchema,
  })
  .meta({
    id: 'ExamSupervisionSummaryRes',
  });

export type ExamSupervisionSummaryRes = z.infer<typeof examSupervisionSummaryResSchema>;
