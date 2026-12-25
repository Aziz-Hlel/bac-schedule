import z from 'zod';
import { zodString } from './shared/string.zod';

export const classroomBaseSchema = {
  id: z.uuid(),
  name: zodString('Classroom name', { min: 1, max: 10 }),
  schoolId: z.uuid(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
};
