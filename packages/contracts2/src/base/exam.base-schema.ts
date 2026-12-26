import z from 'zod';
import majorSchema from './enums/major.schema';
import subjectSchema from './enums/subject.schema';
import termSchema from './enums/term.schema';
import timeOfDaySchema from './enums/time-of-day.schema';

export const examBaseSchema = {
  id: z.uuid(),
  major: majorSchema,
  subject: subjectSchema,
  term: termSchema,
  date: z.iso.date('Exam date must be a valid date'),
  // `precision: -1` means hours and minutes only ("08:00").
  startTime: z.iso.time({ precision: -1, error: 'Start time must be a valid time (HH:MM)' }),
  endTime: z.iso.time({ precision: -1, error: 'End time must be a valid time (HH:MM)' }),
  timeOfDay: timeOfDaySchema,
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
};
