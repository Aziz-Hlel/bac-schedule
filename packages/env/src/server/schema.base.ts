import z from 'zod';
import {
  API_PORT,
  dbSchema,
  FIREBASE_CERT,
  jwtSchema,
  mobileVersionsSchema,
  redisSchema,
  smtpSchema,
} from './envs.fields';

const baseSchema = z.object({
  // APP
  API_PORT,

  // FIREBASE
  FIREBASE_CERT,

  // JWT
  ...jwtSchema,

  // DB
  ...dbSchema,

  // REDIS
  ...redisSchema,

  // SMTP
  ...smtpSchema,

  // APP VERSIONS
  ...mobileVersionsSchema,
});

export default baseSchema;
