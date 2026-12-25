import { z } from 'zod';
import { classroomBaseSchema } from '../../base/classroom.base-schema';

// /schools/:schoolId/classrooms/:id
export const classroomIdParamSchema = z
  .object({
    schoolId: classroomBaseSchema.schoolId,
    id: classroomBaseSchema.id,
  })
  .meta({
    id: 'ClassroomIdParam',
  });

export type ClassroomIdParam = z.infer<typeof classroomIdParamSchema>;
