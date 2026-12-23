import type { UserRole } from '@bac/db2/prisma';
import type { Request } from 'express';

export type AuthRequest = Request & {
  user: {
    id: string;
    role: UserRole;
  };
};
