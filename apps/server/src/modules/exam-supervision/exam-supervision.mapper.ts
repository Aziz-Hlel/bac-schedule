import type { ExamSupervisionSummaryRes } from '@bac/contracts2/schemas/exam-supervision/exam-supervision-summary.res';
import { TeacherMapper } from '../teacher/teacher.mapper';
import type { ExamSupervisionSummaryRow } from './exam-supervision.select';

export class ExamSupervisionMapper {
  static toSummaryRes = (supervision: ExamSupervisionSummaryRow): ExamSupervisionSummaryRes => ({
    role: supervision.role,
    supervisor: TeacherMapper.toSummaryRes(supervision.supervisor),
  });
}
