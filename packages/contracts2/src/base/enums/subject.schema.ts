import { SubjectEnum } from '@bac/db2/prisma/enums';
import { z } from 'zod';

const subjectSchema = z.enum(SubjectEnum).meta({
  id: 'Subject',
  description: 'Subject enum',
});

export default subjectSchema;
