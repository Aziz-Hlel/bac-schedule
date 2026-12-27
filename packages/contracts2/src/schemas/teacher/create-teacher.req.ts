import { z } from 'zod';
import { teacherBaseSchema } from '../../base/teacher.base-schema';

export const createTeacherReqSchema = z
  .object({
    publicId: teacherBaseSchema.publicId,
    firstName: teacherBaseSchema.firstName,
    lastName: teacherBaseSchema.lastName,
    gender: teacherBaseSchema.gender,
    isTeacher: teacherBaseSchema.isTeacher,
    subject: teacherBaseSchema.subject,
  })
  .meta({
    id: 'CreateTeacherReq',
  });

export type CreateTeacherReq = z.infer<typeof createTeacherReqSchema>;
