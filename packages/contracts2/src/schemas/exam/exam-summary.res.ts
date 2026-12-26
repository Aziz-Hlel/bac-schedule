import { z } from 'zod';
import { examBaseSchema } from '../../base/exam.base-schema';

/** Just enough to show an exam in a timetable, for lists and nesting in other responses. */
export const examSummaryResSchema = z
  .object({
    id: examBaseSchema.id,
    major: examBaseSchema.major,
    subject: examBaseSchema.subject,
    term: examBaseSchema.term,
    date: examBaseSchema.date,
    startTime: examBaseSchema.startTime,
    endTime: examBaseSchema.endTime,
  })
  .meta({
    id: 'ExamSummaryRes',
  });

export type ExamSummaryRes = z.infer<typeof examSummaryResSchema>;
