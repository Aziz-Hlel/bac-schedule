import { UserRole, type Prisma } from '@bac/db2/prisma';

export const adminSeedData = [
  {
    email: 'm.aziz.hlel@gmail.com',
    role: UserRole.SUPER_ADMIN,
    suggestedUsername: 'Tigana',
    isEmailVerified: true,
    profile: { create: { username: 'Tigana' } },
  },
  {
    email: 'tigana137@gmail.com',
    role: UserRole.ADMIN,
    suggestedUsername: 'Tigana',
    isEmailVerified: true,
    profile: { create: { username: 'Tigana' } },
  },
] as const satisfies Prisma.UserCreateInput[];
