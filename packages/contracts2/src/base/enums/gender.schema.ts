import { Gender } from '@bac/db2/prisma/enums';
import { z } from 'zod';

const genderSchema = z.enum(Gender).meta({
  id: 'Gender',
  description: 'Gender enum',
});

export default genderSchema;
