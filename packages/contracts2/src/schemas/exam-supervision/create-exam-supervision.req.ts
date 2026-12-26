import { z } from 'zod';
import { examSupervisionBaseSchema } from '../../base/exam-supervision.base-schema';

export const createExamSupervisionReqSchema = z
  .object({
    examSessionId: examSupervisionBaseSchema.examSessionId,
    supervisorId: examSupervisionBaseSchema.supervisorId,
    role: examSupervisionBaseSchema.role,
  })
  .meta({
    id: 'CreateExamSupervisionReq',
  });

export type CreateExamSupervisionReq = z.infer<typeof createExamSupervisionReqSchema>;
