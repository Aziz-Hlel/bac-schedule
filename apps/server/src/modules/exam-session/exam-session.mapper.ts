import type { ExamSessionSummaryRes } from '@bac/contracts2/schemas/exam-session/exam-session-summary.res';
import { ExamSupervisionMapper } from '../exam-supervision/exam-supervision.mapper';
import { ExamMapper } from '../exam/exam.mapper';
import type { ExamSessionSummaryRow } from './exam-session.select';

export class ExamSessionMapper {
  static toSummaryRes = (session: ExamSessionSummaryRow): ExamSessionSummaryRes => ({
    id: session.id,
    exam: ExamMapper.toSummaryRes(session.exam),
    supervisions: session.supervisions.map(ExamSupervisionMapper.toSummaryRes),
  });
}
