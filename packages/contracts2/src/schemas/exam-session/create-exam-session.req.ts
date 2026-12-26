import { z } from 'zod';
import { examSessionBaseSchema } from '../../base/exam-session.base-schema';

export const createExamSessionReqSchema = z
  .object({
    classroomId: examSessionBaseSchema.classroomId,
    examId: examSessionBaseSchema.examId,
  })
  .meta({
    id: 'CreateExamSessionReq',
  });

export type CreateExamSessionReq = z.infer<typeof createExamSessionReqSchema>;
