import { z } from 'zod';
import { classroomBaseSchema } from '../../base/classroom.base-schema';

/** Just enough to show or link to a classroom, for lists and nesting in other responses. */
export const classroomSummaryResSchema = z
  .object({
    id: classroomBaseSchema.id,
    name: classroomBaseSchema.name,
  })
  .meta({
    id: 'ClassroomSummaryRes',
  });

export type ClassroomSummaryRes = z.infer<typeof classroomSummaryResSchema>;
