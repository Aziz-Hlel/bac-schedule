import type { ExamSupervisionSummaryRes } from '@bac/contracts2/schemas/exam-supervision/exam-supervision-summary.res';
import type { TeacherSupervisionRes } from '@bac/contracts2/schemas/exam-supervision/teacher-supervision.res';
import { ClassroomMapper } from '../classroom/classroom.mapper';
import { ExamMapper } from '../exam/exam.mapper';
import { TeacherMapper } from '../teacher/teacher.mapper';
import type { ExamSupervisionSummaryRow, TeacherSupervisionRow } from './exam-supervision.select';

export class ExamSupervisionMapper {
  static toSummaryRes = (supervision: ExamSupervisionSummaryRow): ExamSupervisionSummaryRes => ({
    role: supervision.role,
    supervisor: TeacherMapper.toSummaryRes(supervision.supervisor),
  });

  static toTeacherSupervisionRes = (supervision: TeacherSupervisionRow): TeacherSupervisionRes => ({
    id: supervision.id,
    role: supervision.role,
    classroom: ClassroomMapper.toSummaryRes(supervision.examSession.classroom),
    exam: ExamMapper.toSummaryRes(supervision.examSession.exam),
  });
}
