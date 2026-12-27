import type { UserRole } from '@/api/generated';

const PERMISSION_SCORE: Record<UserRole, number> = {
  SUPER_ADMIN: 2,
  ADMIN: 1,
  USER: 0,
};
export default PERMISSION_SCORE;
