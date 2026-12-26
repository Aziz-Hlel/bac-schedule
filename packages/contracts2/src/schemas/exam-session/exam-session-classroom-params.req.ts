import { z } from 'zod';
import { classroomBaseSchema } from '../../base/classroom.base-schema';
import { examSessionBaseSchema } from '../../base/exam-session.base-schema';

// /schools/:schoolId/classrooms/:classroomId/exam-sessions
export const examSessionClassroomParamsSchema = z
  .object({
    schoolId: classroomBaseSchema.schoolId,
    classroomId: examSessionBaseSchema.classroomId,
  })
  .meta({
    id: 'ExamSessionClassroomParams',
  });

export type ExamSessionClassroomParams = z.infer<typeof examSessionClassroomParamsSchema>;
