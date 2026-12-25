import { z } from 'zod';
import { teacherBaseSchema } from '../../base/teacher.base-schema';

// /schools/:schoolId/teachers
export const teacherSchoolParamsSchema = z
  .object({
    schoolId: teacherBaseSchema.schoolId,
  })
  .meta({
    id: 'TeacherSchoolParams',
  });

export type TeacherSchoolParams = z.infer<typeof teacherSchoolParamsSchema>;
