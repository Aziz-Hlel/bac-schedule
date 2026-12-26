import { z } from 'zod';
import { examSessionBaseSchema } from '../../base/exam-session.base-schema';

export const setExamSessionsReqSchema = z
  .object({
    examIds: z.array(examSessionBaseSchema.examId),
  })
  .meta({
    id: 'SetExamSessionsReq',
  });

export type SetExamSessionsReq = z.infer<typeof setExamSessionsReqSchema>;
