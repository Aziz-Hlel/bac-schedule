import { z } from 'zod';
import { examBaseSchema } from '../../base/exam.base-schema';

export const examIdParamSchema = z
  .object({
    id: examBaseSchema.id,
  })
  .meta({
    id: 'ExamIdParam',
  });

export type ExamIdParam = z.infer<typeof examIdParamSchema>;
