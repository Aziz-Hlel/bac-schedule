import { z } from 'zod';
import { baseQueryParamsSchema, generateSortByFieldSchema } from '../../request-parameters/query-params.base-schema';
import type { TeacherRes } from './teacher.res';

const sortableFields = [
  'createdAt',
  'updatedAt',
  'firstName',
  'lastName',
  'subject',
] as const satisfies (keyof TeacherRes)[];

export const listTeacherQueryParamsSchema = z
  .object({
    ...baseQueryParamsSchema.shape,
    sortBy: generateSortByFieldSchema(sortableFields, 'createdAt'),
  })
  .meta({
    id: 'ListTeacherQueryParams',
  });

export type ListTeacherQueryParams = z.infer<typeof listTeacherQueryParamsSchema>;
