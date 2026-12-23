import { UserRole } from '@bac/db2/prisma/enums';
import { z } from 'zod';

const userRoleSchema = z.enum(UserRole).meta({
  id: 'UserRole',
  description: 'UserRole enum',
});

export default userRoleSchema;
