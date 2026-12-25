import { z } from 'zod';
import { profileBaseSchema } from '../../base/profile.base-schema';

/** Just enough to show or link to a profile, for nesting in other responses. */
export const profileSummaryResSchema = z
  .object({
    id: profileBaseSchema.id,
    username: profileBaseSchema.username,
  })
  .meta({
    id: 'ProfileSummaryRes',
  });

export type ProfileSummaryRes = z.infer<typeof profileSummaryResSchema>;
