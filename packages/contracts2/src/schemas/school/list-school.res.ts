import { z } from 'zod';
import { schoolResSchema } from './school.res';

export const listSchoolResSchema = z.array(schoolResSchema).meta({
  id: 'ListSchoolRes',
  description: 'List of schools',
});

export type ListSchoolRes = z.infer<typeof listSchoolResSchema>;
