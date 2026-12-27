import { z } from 'zod';
import { teacherSupervisionResSchema } from './teacher-supervision.res';

export const listTeacherSupervisionResSchema = z.array(teacherSupervisionResSchema).meta({
  id: 'ListTeacherSupervisionRes',
  description: 'List of the supervisions of a teacher',
});

export type ListTeacherSupervisionRes = z.infer<typeof listTeacherSupervisionResSchema>;
