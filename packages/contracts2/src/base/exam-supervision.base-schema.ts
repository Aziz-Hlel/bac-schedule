import z from 'zod';
import supervisorRoleSchema from './enums/supervisor-role.schema';

export const examSupervisionBaseSchema = {
  id: z.uuid(),
  supervisorId: z.uuid(),
  examSessionId: z.uuid(),
  role: supervisorRoleSchema,
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
};
