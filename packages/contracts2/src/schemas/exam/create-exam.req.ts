import { z } from 'zod';
import { examBaseSchema } from '../../base/exam.base-schema';

export const createExamReqSchema = z
  .object({
    major: examBaseSchema.major,
    subject: examBaseSchema.subject,
    term: examBaseSchema.term,
    date: examBaseSchema.date,
    startTime: examBaseSchema.startTime,
    endTime: examBaseSchema.endTime,
    timeOfDay: examBaseSchema.timeOfDay,
  })
  // Times are "HH:MM" strings, so comparing them as text compares the times.
  .refine((data) => data.endTime > data.startTime, {
    message: 'Exam must end after it starts',
    path: ['endTime'],
  })
  .meta({
    id: 'CreateExamReq',
  });

export type CreateExamReq = z.infer<typeof createExamReqSchema>;
