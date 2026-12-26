import { SupervisorRole } from '@bac/db2/prisma/enums';
import { z } from 'zod';

const supervisorRoleSchema = z.enum(SupervisorRole).meta({
  id: 'SupervisorRole',
  description: 'SupervisorRole enum',
});

export default supervisorRoleSchema;
