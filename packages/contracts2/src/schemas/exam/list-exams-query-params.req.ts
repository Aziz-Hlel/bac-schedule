import { z } from 'zod';
import { examBaseSchema } from '../../base/exam.base-schema';
import { baseQueryParamsSchema, generateSortByFieldSchema } from '../../request-parameters/query-params.base-schema';
import type { ExamRes } from './exam.res';

const sortableFields = ['date', 'createdAt', 'updatedAt', 'subject', 'major'] as const satisfies (keyof ExamRes)[];

export const listExamQueryParamsSchema = z
  .object({
    ...baseQueryParamsSchema.omit({ search: true }).shape,
    sortBy: generateSortByFieldSchema(sortableFields, 'date'),
    term: examBaseSchema.term.optional(),
    major: examBaseSchema.major.optional(),
  })
  .meta({
    id: 'ListExamQueryParams',
  });

export type ListExamQueryParams = z.infer<typeof listExamQueryParamsSchema>;
