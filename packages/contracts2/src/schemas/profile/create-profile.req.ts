import { z } from 'zod';
import { profileBaseSchema } from '../../base/profile.base-schema';

export const createProfileReqSchema = z
  .object({
    username: profileBaseSchema.username,
    phone: profileBaseSchema.phone,
    occupation: profileBaseSchema.occupation,
  })
  .meta({
    id: 'CreateProfileReq',
  });

export type CreateProfileReq = z.infer<typeof createProfileReqSchema>;
