import { MajorEnum } from '@bac/db2/prisma/enums';
import { z } from 'zod';

const majorSchema = z.enum(MajorEnum).meta({
  id: 'Major',
  description: 'Major enum',
});

export default majorSchema;
