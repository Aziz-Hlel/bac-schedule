import { z } from 'zod';
import { examSessionSummaryResSchema } from './exam-session-summary.res';

export const listExamSessionResSchema = z.array(examSessionSummaryResSchema).meta({
  id: 'ListExamSessionRes',
  description: 'List of exam sessions',
});

export type ListExamSessionRes = z.infer<typeof listExamSessionResSchema>;
