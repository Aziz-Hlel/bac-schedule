import type { z } from 'zod';
import { createClassroomReqSchema } from './create-classroom.req';

export const updateClassroomReqSchema = createClassroomReqSchema.meta({
  id: 'UpdateClassroomReq',
});

export type UpdateClassroomReq = z.infer<typeof updateClassroomReqSchema>;
