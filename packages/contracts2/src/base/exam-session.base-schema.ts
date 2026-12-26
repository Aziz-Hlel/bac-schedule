import z from 'zod';

export const examSessionBaseSchema = {
  id: z.uuid(),
  classroomId: z.uuid(),
  examId: z.uuid(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
};
