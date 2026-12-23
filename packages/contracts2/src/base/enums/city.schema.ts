import { CityEnum } from '@bac/db2/prisma/enums';
import { z } from 'zod';

const citySchema = z.enum(CityEnum).meta({
  id: 'City',
  description: 'City enum',
});

export default citySchema;
