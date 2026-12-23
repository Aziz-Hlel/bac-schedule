import type { Principal } from '@/types/api/authRequest';
import { UserRole, type School } from '@bac/db2/prisma';

/** The only fields the rules need, so callers can `select` just these. */
type SchoolAccess = Pick<School, 'ownerId'>;

const isOwnerOrSuperAdmin = (user: Principal, school: SchoolAccess) =>
  user.role === UserRole.SUPER_ADMIN || school.ownerId === user.id;

/** Who can do what on a given school. Role-only checks stay in the route's `userRoles`. */
export const schoolPolicy = {
  canRead: isOwnerOrSuperAdmin,
  canUpdate: isOwnerOrSuperAdmin,
};
