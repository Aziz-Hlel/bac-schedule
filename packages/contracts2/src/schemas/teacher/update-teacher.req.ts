import type { z } from 'zod';
import { createTeacherReqSchema } from './create-teacher.req';

export const updateTeacherReqSchema = createTeacherReqSchema.meta({
  id: 'UpdateTeacherReq',
});

export type UpdateTeacherReq = z.infer<typeof updateTeacherReqSchema>;
