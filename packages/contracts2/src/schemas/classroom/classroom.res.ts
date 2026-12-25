import { z } from 'zod';
import { classroomBaseSchema } from '../../base/classroom.base-schema';

export const classroomResSchema = z
  .object({
    id: classroomBaseSchema.id,
    name: classroomBaseSchema.name,
    createdAt: classroomBaseSchema.createdAt,
    updatedAt: classroomBaseSchema.updatedAt,
  })
  .meta({
    id: 'ClassroomRes',
  });

export type ClassroomRes = z.infer<typeof classroomResSchema>;
