import z from 'zod';

export const logoutQuerySchema = z
  .object({
    allDevices: z
      .enum(['true', 'false'])
      .optional()
      .meta({ description: 'Revoke every session of the user, not only the current one' }),
  })
  .meta({ id: 'LogoutQuery' });

export type LogoutQuery = z.infer<typeof logoutQuerySchema>;
