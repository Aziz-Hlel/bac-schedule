import type { z } from 'zod';
import { createExamReqSchema } from './create-exam.req';

export const updateExamReqSchema = createExamReqSchema.meta({
  id: 'UpdateExamReq',
});

export type UpdateExamReq = z.infer<typeof updateExamReqSchema>;
