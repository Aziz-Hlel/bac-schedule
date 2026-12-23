import { z } from 'zod';
import { schoolBaseSchema } from '../../base/school.base-schema';

export const schoolIdParamSchema = z
  .object({
    id: schoolBaseSchema.id,
  })
  .meta({
    id: 'SchoolIdParam',
  });

export type SchoolIdParam = z.infer<typeof schoolIdParamSchema>;
