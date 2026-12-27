import { z } from 'zod';
import majorSchema from '../../base/enums/major.schema';
import { examSummaryResSchema } from './exam-summary.res';

export const listExamByMajorResSchema = z.record(majorSchema, z.array(examSummaryResSchema)).meta({
  id: 'ListExamByMajorRes',
  description: 'List of exams for each major',
  required: majorSchema.options, // zod-to-openapi marks the keys of a record as optional
});

export type ListExamByMajorRes = z.infer<typeof listExamByMajorResSchema>;
