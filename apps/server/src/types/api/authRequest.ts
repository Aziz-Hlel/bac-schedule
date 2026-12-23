import type { UserRole } from '@bac/db2/prisma';
import type { Request } from 'express';

export type Principal = {
  id: string;
  role: UserRole;
};

export type AuthRequest = Request & { user: Principal };
