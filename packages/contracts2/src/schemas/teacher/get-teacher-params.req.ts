import { z } from 'zod';
import { teacherBaseSchema } from '../../base/teacher.base-schema';

// /schools/:schoolId/teachers/:id
export const teacherIdParamSchema = z
  .object({
    schoolId: teacherBaseSchema.schoolId,
    id: teacherBaseSchema.id,
  })
  .meta({
    id: 'TeacherIdParam',
  });

export type TeacherIdParam = z.infer<typeof teacherIdParamSchema>;
