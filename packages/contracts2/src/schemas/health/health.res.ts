import { z } from 'zod';

export const healthResSchema = z
  .object({
    uptime: z.number().meta({ description: 'Seconds since the server started' }),
  })
  .meta({
    id: 'HealthRes',
  });

export type HealthRes = z.infer<typeof healthResSchema>;
