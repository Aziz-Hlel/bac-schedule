import { z } from 'zod';
import { classroomBaseSchema } from '../../base/classroom.base-schema';

// /schools/:schoolId/classrooms
export const classroomSchoolParamsSchema = z
  .object({
    schoolId: classroomBaseSchema.schoolId,
  })
  .meta({
    id: 'ClassroomSchoolParams',
  });

export type ClassroomSchoolParams = z.infer<typeof classroomSchoolParamsSchema>;
