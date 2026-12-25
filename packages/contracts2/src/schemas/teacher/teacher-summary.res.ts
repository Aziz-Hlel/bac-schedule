import { z } from 'zod';
import { teacherBaseSchema } from '../../base/teacher.base-schema';

/** Just enough to show or link to a teacher, for lists and nesting in other responses. */
export const teacherSummaryResSchema = z
  .object({
    id: teacherBaseSchema.id,
    firstName: teacherBaseSchema.firstName,
    lastName: teacherBaseSchema.lastName,
    subject: teacherBaseSchema.subject,
  })
  .meta({
    id: 'TeacherSummaryRes',
  });

export type TeacherSummaryRes = z.infer<typeof teacherSummaryResSchema>;
