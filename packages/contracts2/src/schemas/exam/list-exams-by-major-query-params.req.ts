import { z } from 'zod';
import { examBaseSchema } from '../../base/exam.base-schema';

export const listExamByMajorQueryParamsSchema = z
  .object({
    // Defaults to the current term, in the service.
    term: examBaseSchema.term.optional(),
  })
  .meta({
    id: 'ListExamByMajorQueryParams',
  });

export type ListExamByMajorQueryParams = z.infer<typeof listExamByMajorQueryParamsSchema>;
