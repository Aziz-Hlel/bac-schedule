import z from 'zod';
import { zodNullableString, zodString } from './shared/string.zod';

export const profileBaseSchema = {
  id: z.uuid(),
  username: zodString('Username', { min: 1 }),
  phone: zodNullableString('Phone', { max: 15 }),
  occupation: zodNullableString('Occupation'),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
};
