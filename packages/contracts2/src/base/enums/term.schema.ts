import { TermEnum } from '@bac/db2/prisma/enums';
import { z } from 'zod';

const termSchema = z.enum(TermEnum).meta({
  id: 'Term',
  description: 'Term enum',
});

export default termSchema;
