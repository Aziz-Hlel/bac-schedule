import { z } from 'zod';
import { schoolBaseSchema } from '../../base/school.base-schema';

/** Just enough to show or link to a school, for lists and nesting in other responses. */
export const schoolSummaryResSchema = z
  .object({
    id: schoolBaseSchema.id,
    name: schoolBaseSchema.name,
    city: schoolBaseSchema.city,
  })
  .meta({
    id: 'SchoolSummaryRes',
  });

export type SchoolSummaryRes = z.infer<typeof schoolSummaryResSchema>;
