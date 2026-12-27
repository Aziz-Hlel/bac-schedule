import { UserRole, type Prisma } from '@bac/db2/prisma';
import { genUuid } from '../helper/generateUuid';

/** Same password for every dev admin, to log in without Google. */
export const devAdminPassword = 'Password123!';

const devAdminSeedData = {
  admin1: {
    id: genUuid('admin1'),
    email: 'tigana137@gmail.com',
    role: UserRole.ADMIN,
    suggestedUsername: 'Tigana',
    isEmailVerified: true,
    profile: { create: { username: 'Tigana' } },
  },
  admin2: {
    id: genUuid('admin2'),
    email: 'admin2@gmail.com',
    role: UserRole.ADMIN,
    suggestedUsername: 'Admin 2',
    isEmailVerified: true,
    profile: { create: { username: 'Admin 2' } },
  },
  admin3: {
    id: genUuid('admin3'),
    email: 'admin3@gmail.com',
    role: UserRole.ADMIN,
    suggestedUsername: 'Admin 3',
    isEmailVerified: true,
    profile: { create: { username: 'Admin 3' } },
  },
  admin4: {
    id: genUuid('admin4'),
    email: 'admin4@gmail.com',
    role: UserRole.ADMIN,
    suggestedUsername: 'Admin 4',
    isEmailVerified: true,
    profile: { create: { username: 'Admin 4' } },
  },
  admin5: {
    id: genUuid('admin5'),
    email: 'admin5@gmail.com',
    role: UserRole.ADMIN,
    suggestedUsername: 'Admin 5',
    isEmailVerified: true,
    profile: { create: { username: 'Admin 5' } },
  },
} as const satisfies Record<string, Prisma.UserCreateInput>;

export default devAdminSeedData;
