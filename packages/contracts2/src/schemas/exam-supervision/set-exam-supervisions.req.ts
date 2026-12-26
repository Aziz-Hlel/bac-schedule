import { z } from 'zod';
import { examSupervisionBaseSchema } from '../../base/exam-supervision.base-schema';

// `null` leaves the role empty.
export const setExamSupervisionsReqSchema = z
  .object({
    primaryMaleId: examSupervisionBaseSchema.supervisorId.nullable(),
    primaryFemaleId: examSupervisionBaseSchema.supervisorId.nullable(),
    secondaryId: examSupervisionBaseSchema.supervisorId.nullable(),
  })
  .refine((data) => data.primaryFemaleId === null || data.primaryFemaleId !== data.primaryMaleId, {
    message: 'A teacher can only have one role in an exam session',
    path: ['primaryFemaleId'],
  })
  .refine(
    (data) =>
      data.secondaryId === null ||
      (data.secondaryId !== data.primaryMaleId && data.secondaryId !== data.primaryFemaleId),
    {
      message: 'A teacher can only have one role in an exam session',
      path: ['secondaryId'],
    },
  )
  .meta({
    id: 'SetExamSupervisionsReq',
  });

export type SetExamSupervisionsReq = z.infer<typeof setExamSupervisionsReqSchema>;
