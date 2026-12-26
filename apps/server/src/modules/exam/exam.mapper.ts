import { fromDbDate, fromDbTime, toDbDate, toDbTime } from '@/db/dateTime';
import type { CreateExamReq } from '@bac/contracts2/schemas/exam/create-exam.req';
import type { ExamSummaryRes } from '@bac/contracts2/schemas/exam/exam-summary.res';
import type { ExamRes } from '@bac/contracts2/schemas/exam/exam.res';
import type { UpdateExamReq } from '@bac/contracts2/schemas/exam/update-exam.req';
import type { Exam, Prisma } from '@bac/db2/prisma';
import type { ExamSummaryRow } from './exam.select';

export class ExamMapper {
  static toRes = (exam: Exam): ExamRes => ({
    id: exam.id,
    major: exam.major,
    subject: exam.subject,
    term: exam.term,
    date: fromDbDate(exam.date),
    startTime: fromDbTime(exam.startTime),
    endTime: fromDbTime(exam.endTime),
    timeOfDay: exam.timeOfDay,
    createdAt: exam.createdAt.toISOString(),
    updatedAt: exam.updatedAt.toISOString(),
  });

  static toSummaryRes = (exam: ExamSummaryRow): ExamSummaryRes => ({
    id: exam.id,
    major: exam.major,
    subject: exam.subject,
    term: exam.term,
    date: fromDbDate(exam.date),
    startTime: fromDbTime(exam.startTime),
    endTime: fromDbTime(exam.endTime),
  });

  /** Request body -> database row, for create and update. */
  static toDbData = (data: CreateExamReq | UpdateExamReq) =>
    ({
      ...data,
      date: toDbDate(data.date),
      startTime: toDbTime(data.startTime),
      endTime: toDbTime(data.endTime),
    }) satisfies Prisma.ExamCreateInput;
}
