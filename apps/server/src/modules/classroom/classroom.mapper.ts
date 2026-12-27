import type {
  ClassroomExamSessionCountsRes,
  ExamSessionCounts,
} from '@bac/contracts2/schemas/classroom/classroom-exam-session-counts.res';
import type { ClassroomSummaryRes } from '@bac/contracts2/schemas/classroom/classroom-summary.res';
import type { ClassroomRes } from '@bac/contracts2/schemas/classroom/classroom.res';
import type { Classroom } from '@bac/db2/prisma';
import type { ClassroomExamSessionCountsRow, ClassroomSummaryRow } from './classroom.select';

export class ClassroomMapper {
  static toRes = (classroom: Classroom): ClassroomRes => ({
    id: classroom.id,
    name: classroom.name,
    createdAt: classroom.createdAt.toISOString(),
    updatedAt: classroom.updatedAt.toISOString(),
  });

  static toSummaryRes = (classroom: ClassroomSummaryRow): ClassroomSummaryRes => ({
    id: classroom.id,
    name: classroom.name,
  });

  static toExamSessionCountsRes = (classroom: ClassroomExamSessionCountsRow): ClassroomExamSessionCountsRes => {
    const examSessionCounts: ExamSessionCounts = {
      COMPUTER_SCIENCE: 0,
      MATH: 0,
      SCIENCE: 0,
      LETTRE: 0,
      TECHNIQUE: 0,
      ECO: 0,
      SPORT: 0,
      ELECTIVE: 0,
    };

    for (const { exam } of classroom.examSessions) {
      examSessionCounts[exam.major] += 1;
    }

    return { ...ClassroomMapper.toSummaryRes(classroom), examSessionCounts };
  };
}
