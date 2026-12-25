import { z } from 'zod';
import { schoolSummaryResSchema } from './school-summary.res';

export const listSchoolResSchema = z.array(schoolSummaryResSchema).meta({
  id: 'ListSchoolRes',
  description: 'List of schools',
});

export type ListSchoolRes = z.infer<typeof listSchoolResSchema>;
