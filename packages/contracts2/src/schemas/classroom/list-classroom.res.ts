import { z } from 'zod';
import { classroomSummaryResSchema } from './classroom-summary.res';

export const listClassroomResSchema = z.array(classroomSummaryResSchema).meta({
  id: 'ListClassroomRes',
  description: 'List of classrooms',
});

export type ListClassroomRes = z.infer<typeof listClassroomResSchema>;
