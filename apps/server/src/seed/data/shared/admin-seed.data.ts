import { UserRole, type Prisma } from '@bac/db2/prisma';
import { genUuid } from '../helper/generateUuid';

const sharedAdminSeedData = [
  {
    id: genUuid('m.aziz.hlel@gmail.com'),
    email: 'm.aziz.hlel@gmail.com',
    role: UserRole.SUPER_ADMIN,
    suggestedUsername: 'Tigana',
    isEmailVerified: true,
    profile: { create: { username: 'Tigana' } },
  },
] as const satisfies Prisma.UserCreateInput[];

export default sharedAdminSeedData;
