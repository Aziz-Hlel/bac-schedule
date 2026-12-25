import { z } from 'zod';
import { teacherSummaryResSchema } from './teacher-summary.res';

export const listTeacherResSchema = z.array(teacherSummaryResSchema).meta({
  id: 'ListTeacherRes',
  description: 'List of teachers',
});

export type ListTeacherRes = z.infer<typeof listTeacherResSchema>;
