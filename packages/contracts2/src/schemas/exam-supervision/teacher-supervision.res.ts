import { z } from 'zod';
import { examSupervisionBaseSchema } from '../../base/exam-supervision.base-schema';
import { classroomSummaryResSchema } from '../classroom/classroom-summary.res';
import { examSummaryResSchema } from '../exam/exam-summary.res';

/** A supervision seen from its teacher: which exam, in which classroom, in which role. */
export const teacherSupervisionResSchema = z
  .object({
    id: examSupervisionBaseSchema.id,
    role: examSupervisionBaseSchema.role,
    classroom: classroomSummaryResSchema,
    exam: examSummaryResSchema,
  })
  .meta({
    id: 'TeacherSupervisionRes',
  });

export type TeacherSupervisionRes = z.infer<typeof teacherSupervisionResSchema>;
