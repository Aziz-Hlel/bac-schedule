import { z } from 'zod';
import { examSummaryResSchema } from './exam-summary.res';

export const listExamResSchema = z.array(examSummaryResSchema).meta({
  id: 'ListExamRes',
  description: 'List of exams',
});

export type ListExamRes = z.infer<typeof listExamResSchema>;
