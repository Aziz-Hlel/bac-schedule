import type { z } from 'zod';
import { createSchoolReqSchema } from './create-school.req';

export const updateSchoolReqSchema = createSchoolReqSchema.meta({
  id: 'UpdateSchoolReq',
});

export type UpdateSchoolReq = z.infer<typeof updateSchoolReqSchema>;
