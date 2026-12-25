import { z } from 'zod';
import { profileSummaryResSchema } from '../profile/profile-summary.res';
import { schoolSummaryResSchema } from '../school/school-summary.res';
import { userSummaryResSchema } from '../user/user-summary.res';

/** Response for GET /api/auth/me. */
export const meResSchema = z
  .object({
    user: userSummaryResSchema,
    // Not `.nullable()`: zod-to-openapi drops the null from schemas that have an `id`.
    profile: z.union([profileSummaryResSchema, z.null()]),
    school: z.union([schoolSummaryResSchema, z.null()]),
  })
  .meta({
    id: 'MeRes',
    description: 'Current authenticated user with profile and school',
  });

export type MeRes = z.infer<typeof meResSchema>;
