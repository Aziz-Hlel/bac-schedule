import { z } from 'zod';
import { baseQueryParamsSchema, generateSortByFieldSchema } from '../../request-parameters/query-params.base-schema';
import type { ClassroomRes } from './classroom.res';

const sortableFields = ['createdAt', 'updatedAt', 'name'] as const satisfies (keyof ClassroomRes)[];

export const listClassroomQueryParamsSchema = z
  .object({
    ...baseQueryParamsSchema.shape,
    sortBy: generateSortByFieldSchema(sortableFields, 'createdAt'),
  })
  .meta({
    id: 'ListClassroomQueryParams',
  });

export type ListClassroomQueryParams = z.infer<typeof listClassroomQueryParamsSchema>;
