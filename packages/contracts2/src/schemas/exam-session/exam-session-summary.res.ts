import { z } from 'zod';
import { examSessionBaseSchema } from '../../base/exam-session.base-schema';
import { examSupervisionSummaryResSchema } from '../exam-supervision/exam-supervision-summary.res';
import { examSummaryResSchema } from '../exam/exam-summary.res';

/** Enough to show the session in the timetable of a classroom. */
export const examSessionSummaryResSchema = z
  .object({
    id: examSessionBaseSchema.id,
    exam: examSummaryResSchema,
    // Only the roles that are filled, so between 0 and 3.
    supervisions: z.array(examSupervisionSummaryResSchema),
  })
  .meta({
    id: 'ExamSessionSummaryRes',
  });

export type ExamSessionSummaryRes = z.infer<typeof examSessionSummaryResSchema>;
