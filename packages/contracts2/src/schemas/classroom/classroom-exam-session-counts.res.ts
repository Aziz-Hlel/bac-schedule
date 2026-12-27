import { z } from 'zod';
import { classroomBaseSchema } from '../../base/classroom.base-schema';
import majorSchema from '../../base/enums/major.schema';

/** Every major is always there, with 0 if the classroom has no sessions for it. */
const examSessionCountsSchema = z.record(majorSchema, z.number().int().nonnegative()).meta({
  id: 'ExamSessionCounts',
  description: 'Number of exam sessions for each major',
  required: majorSchema.options, // zod-to-openapi marks the keys of a record as optional
});

export type ExamSessionCounts = z.infer<typeof examSessionCountsSchema>;

export const classroomExamSessionCountsResSchema = z
  .object({
    id: classroomBaseSchema.id,
    name: classroomBaseSchema.name,
    examSessionCounts: examSessionCountsSchema,
  })
  .meta({
    id: 'ClassroomExamSessionCountsRes',
  });

export type ClassroomExamSessionCountsRes = z.infer<typeof classroomExamSessionCountsResSchema>;
