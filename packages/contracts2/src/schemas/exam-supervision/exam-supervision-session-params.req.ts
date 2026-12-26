import { z } from 'zod';
import { classroomBaseSchema } from '../../base/classroom.base-schema';
import { examSupervisionBaseSchema } from '../../base/exam-supervision.base-schema';

// /schools/:schoolId/exam-sessions/:examSessionId/supervisions
export const examSupervisionSessionParamsSchema = z
  .object({
    schoolId: classroomBaseSchema.schoolId,
    examSessionId: examSupervisionBaseSchema.examSessionId,
  })
  .meta({
    id: 'ExamSupervisionSessionParams',
  });

export type ExamSupervisionSessionParams = z.infer<typeof examSupervisionSessionParamsSchema>;
