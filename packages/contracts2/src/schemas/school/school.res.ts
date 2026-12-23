import { z } from 'zod';
import { schoolBaseSchema } from '../../base/school.base-schema';

export const schoolResSchema = z
  .object({
    id: schoolBaseSchema.id,
    name: schoolBaseSchema.name,
    publicId: schoolBaseSchema.publicId,
    city: schoolBaseSchema.city,
    createdAt: schoolBaseSchema.createdAt,
    updatedAt: schoolBaseSchema.updatedAt,
  })
  .meta({
    id: 'SchoolRes',
  });

export type SchoolRes = z.infer<typeof schoolResSchema>;
