import z from 'zod';
import citySchema from './enums/city.schema';
import { zodString } from './shared/string.zod';

export const schoolBaseSchema = {
  id: z.uuid(),
  name: zodString('School name'),
  publicId: zodString('Public ID', { max: 50 }),
  city: citySchema,
  ownerId: z.uuid(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
};
