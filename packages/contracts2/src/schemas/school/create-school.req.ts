import { z } from 'zod';
import { schoolBaseSchema } from '../../base/school.base-schema';

export const createSchoolReqSchema = z
  .object({
    name: schoolBaseSchema.name,
    publicId: schoolBaseSchema.publicId,
    city: schoolBaseSchema.city,
  })
  .meta({
    id: 'CreateSchoolReq',
  });

export type CreateSchoolReq = z.infer<typeof createSchoolReqSchema>;
