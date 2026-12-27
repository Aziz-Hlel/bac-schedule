import { z } from 'zod';
import { examSupervisionBaseSchema } from '../../base/exam-supervision.base-schema';
import { teacherBaseSchema } from '../../base/teacher.base-schema';

// /schools/:schoolId/teachers/:teacherId/supervisions
export const examSupervisionTeacherParamsSchema = z
  .object({
    schoolId: teacherBaseSchema.schoolId,
    teacherId: examSupervisionBaseSchema.supervisorId,
  })
  .meta({
    id: 'ExamSupervisionTeacherParams',
  });

export type ExamSupervisionTeacherParams = z.infer<typeof examSupervisionTeacherParamsSchema>;
