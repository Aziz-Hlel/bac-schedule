import { z } from 'zod';
import { classroomExamSessionCountsResSchema } from './classroom-exam-session-counts.res';

export const listClassroomExamSessionCountsResSchema = z.array(classroomExamSessionCountsResSchema).meta({
  id: 'ListClassroomExamSessionCountsRes',
  description: 'List of classrooms with their number of exam sessions for each major',
});

export type ListClassroomExamSessionCountsRes = z.infer<typeof listClassroomExamSessionCountsResSchema>;
