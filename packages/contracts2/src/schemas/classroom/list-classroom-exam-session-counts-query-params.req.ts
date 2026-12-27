import { z } from 'zod';
import { examBaseSchema } from '../../base/exam.base-schema';
import { listClassroomQueryParamsSchema } from './list-classrooms-query-params.req';

export const listClassroomExamSessionCountsQueryParamsSchema = z
  .object({
    ...listClassroomQueryParamsSchema.shape,
    // Defaults to the current term, in the service.
    term: examBaseSchema.term.optional(),
  })
  .meta({
    id: 'ListClassroomExamSessionCountsQueryParams',
  });

export type ListClassroomExamSessionCountsQueryParams = z.infer<typeof listClassroomExamSessionCountsQueryParamsSchema>;
