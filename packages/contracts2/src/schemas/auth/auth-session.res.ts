import { z } from 'zod';

/**
 * Body returned by register, login, oauth and refresh.
 * Web clients get the refresh token in an httpOnly cookie, so only mobile clients
 * (`X-Client: mobile`) get `refreshToken` here.
 */
export const authSessionResSchema = z
  .object({
    accessToken: z.string(),
    refreshToken: z.string().optional().meta({ description: 'Only sent to mobile clients' }),
  })
  .meta({
    id: 'AuthSessionRes',
    description: 'Tokens returned after authentication',
  });

export type AuthSessionRes = z.infer<typeof authSessionResSchema>;
