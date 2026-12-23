import { z } from 'zod';
import { profileBaseSchema } from '../../base/profile.base-schema';

export const profileResSchema = z
  .object({
    id: profileBaseSchema.id,
    username: profileBaseSchema.username,
    phone: profileBaseSchema.phone,
    occupation: profileBaseSchema.occupation,
    createdAt: profileBaseSchema.createdAt,
    updatedAt: profileBaseSchema.updatedAt,
  })
  .meta({
    id: 'ProfileRes',
  });

export type ProfileRes = z.infer<typeof profileResSchema>;
