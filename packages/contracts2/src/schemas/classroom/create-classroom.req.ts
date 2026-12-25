import { z } from 'zod';
import { classroomBaseSchema } from '../../base/classroom.base-schema';

export const createClassroomReqSchema = z
  .object({
    name: classroomBaseSchema.name,
  })
  .meta({
    id: 'CreateClassroomReq',
  });

export type CreateClassroomReq = z.infer<typeof createClassroomReqSchema>;
