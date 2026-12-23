import { UserStatus } from '@bac/db2/prisma/enums';
import { z } from 'zod';

const userStatusSchema = z.enum(UserStatus).meta({
  id: 'UserStatus',
  description: 'UserStatus enum',
});

export default userStatusSchema;
