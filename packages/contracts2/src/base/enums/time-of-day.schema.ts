import { TimeOfDayEnum } from '@bac/db2/prisma/enums';
import { z } from 'zod';

const timeOfDaySchema = z.enum(TimeOfDayEnum).meta({
  id: 'TimeOfDay',
  description: 'TimeOfDay enum',
});

export default timeOfDaySchema;
