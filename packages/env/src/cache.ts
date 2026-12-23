import 'dotenv/config';
import z from 'zod';
import { redisSchema } from './server/envs.fields';

export const cacheEnvSchema = z.object(redisSchema);
const validatedEnv = cacheEnvSchema.safeParse(process.env);

export const initCacheEnv = () => {
  if (!validatedEnv.success) {
    const formattedZodError = z.treeifyError(validatedEnv.error);
    throw new Error('❌ ERROR : Zod validation failed', { cause: formattedZodError });
  }

  return validatedEnv.data;
};
