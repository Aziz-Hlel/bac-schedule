import { z } from 'zod';
import { profileResSchema } from '../profile/profile.res';
import { userResSchema } from '../user/user.res';

/** Response for GET /api/auth/me. */
export const meResSchema = z
  .object({
    user: userResSchema,
    // Not `profileResSchema.nullable()`: zod-to-openapi drops the null from schemas that have an `id`.
    profile: z.union([profileResSchema, z.null()]),
  })
  .meta({
    id: 'MeRes',
    description: 'Current authenticated user with profile',
  });

export type MeRes = z.infer<typeof meResSchema>;
