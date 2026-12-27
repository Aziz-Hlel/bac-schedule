import z from 'zod';
import genderSchema from './enums/gender.schema';
import subjectSchema from './enums/subject.schema';
import { zodString } from './shared/string.zod';

export const teacherBaseSchema = {
  id: z.uuid(),
  publicId: zodString('Public ID', { min: 1, max: 50 }),
  firstName: zodString('First name', { min: 1 }),
  lastName: zodString('Last name', { min: 1 }),
  isTeacher: z.boolean(),
  // Not `.nullable()`: zod-to-openapi drops the null from schemas that have an `id`.
  gender: z.union([genderSchema, z.null()]),
  subject: z.union([subjectSchema, z.null()]),
  schoolId: z.uuid(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
};
