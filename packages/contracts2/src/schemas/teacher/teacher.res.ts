import { z } from 'zod';
import { teacherBaseSchema } from '../../base/teacher.base-schema';

export const teacherResSchema = z
  .object({
    id: teacherBaseSchema.id,
    publicId: teacherBaseSchema.publicId,
    firstName: teacherBaseSchema.firstName,
    lastName: teacherBaseSchema.lastName,
    gender: teacherBaseSchema.gender,
    isTeacher: teacherBaseSchema.isTeacher,
    subject: teacherBaseSchema.subject,
    createdAt: teacherBaseSchema.createdAt,
    updatedAt: teacherBaseSchema.updatedAt,
  })
  .meta({
    id: 'TeacherRes',
  });

export type TeacherRes = z.infer<typeof teacherResSchema>;
