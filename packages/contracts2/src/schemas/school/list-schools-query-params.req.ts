import { z } from 'zod';
import { baseQueryParamsSchema, generateSortByFieldSchema } from '../../request-parameters/query-params.base-schema';
import type { SchoolRes } from './school.res';

const sortableFields = ['createdAt', 'updatedAt', 'name'] as const satisfies (keyof SchoolRes)[];

export const listSchoolQueryParamsSchema = z
  .object({
    ...baseQueryParamsSchema.shape,
    sortBy: generateSortByFieldSchema(sortableFields, 'name'),
  })
  .meta({
    id: 'ListSchoolQueryParams',
  });

export type ListSchoolQueryParams = z.infer<typeof listSchoolQueryParamsSchema>;
