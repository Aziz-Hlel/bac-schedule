import { z } from 'zod';
import { userBaseSchema } from '../../base/user.base-schema';

/** Just enough to identify a user, for nesting in other responses. */
export const userSummaryResSchema = z
  .object({
    id: userBaseSchema.id,
    email: userBaseSchema.email,
    role: userBaseSchema.role,
    suggestedUsername: userBaseSchema.suggestedUsername,
  })
  .meta({
    id: 'UserSummaryRes',
  });

export type UserSummaryRes = z.infer<typeof userSummaryResSchema>;
