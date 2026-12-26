import { z } from 'zod';
import { examBaseSchema } from '../../base/exam.base-schema';

export const examResSchema = z
  .object({
    id: examBaseSchema.id,
    major: examBaseSchema.major,
    subject: examBaseSchema.subject,
    term: examBaseSchema.term,
    date: examBaseSchema.date,
    startTime: examBaseSchema.startTime,
    endTime: examBaseSchema.endTime,
    timeOfDay: examBaseSchema.timeOfDay,
    createdAt: examBaseSchema.createdAt,
    updatedAt: examBaseSchema.updatedAt,
  })
  .meta({
    id: 'ExamRes',
  });

export type ExamRes = z.infer<typeof examResSchema>;
