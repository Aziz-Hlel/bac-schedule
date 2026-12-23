import z from 'zod';
import { devEnvs } from './NodeEnvs';
import { minioSchema } from './envs.fields';
import baseSchema from './schema.base';

const devSchema = baseSchema.extend({
  NODE_ENV: z.enum(devEnvs),

  // STORAGE
  ...minioSchema,

  // CORS
  // // ? kept it here just so i don't forget what i did
  // ...corsSchema,
});

export default devSchema;
