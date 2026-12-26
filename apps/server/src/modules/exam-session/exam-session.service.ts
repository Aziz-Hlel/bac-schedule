import prisma from '@/db';
import { NotFoundException } from '@/exceptions';
import { ERROR_CODES } from '@bac/contracts2/exceptions/codes';
import type { ExamSessionSummaryRes } from '@bac/contracts2/schemas/exam-session/exam-session-summary.res';
import type { SetExamSessionsReq } from '@bac/contracts2/schemas/exam-session/set-exam-sessions.req';
import type { Prisma, TermEnum } from '@bac/db2/prisma';
import { systemSettingService } from '../system-setting/system-setting.service';
import { ExamSessionMapper } from './exam-session.mapper';
import { examSessionSummarySelect } from './exam-session.select';

class ExamSessionService {
  listForClassroom = async (classroomId: string, schoolId: string): Promise<ExamSessionSummaryRes[]> => {
    await this.assertClassroomInSchool(classroomId, schoolId);

    const where: Prisma.ExamSessionWhereInput = { classroomId };
    const orderBy: Prisma.ExamSessionOrderByWithRelationInput[] = [
      { exam: { date: 'asc' } },
      { exam: { startTime: 'asc' } },
      { id: 'asc' },
    ];

    const sessions = await prisma.examSession.findMany({
      where,
      orderBy,
      select: examSessionSummarySelect,
    });

    return sessions.map(ExamSessionMapper.toSummaryRes);
  };

  /** Only touches the current term, and keeps the sessions (with their supervisions) of exams that stay. */
  setForClassroom = async (classroomId: string, schoolId: string, data: SetExamSessionsReq) => {
    const examIds = [...new Set(data.examIds)];
    const term = await systemSettingService.getCurrentTerm();

    await this.assertClassroomInSchool(classroomId, schoolId);
    await this.assertExamsInTerm(examIds, term);

    await prisma.$transaction([
      prisma.examSession.deleteMany({ where: { classroomId, exam: { term }, examId: { notIn: examIds } } }),
      prisma.examSession.createMany({
        data: examIds.map((examId) => ({ classroomId, examId })),
        skipDuplicates: true,
      }),
    ]);

    return null;
  };

  private assertClassroomInSchool = async (classroomId: string, schoolId: string) => {
    const classroom = await prisma.classroom.findUnique({
      where: { id: classroomId, schoolId },
      select: { id: true },
    });

    if (!classroom) {
      throw new NotFoundException(`Classroom with id ${classroomId} not found`, {
        code: ERROR_CODES.CLASSROOM.NOT_FOUND,
      });
    }
  };

  private assertExamsInTerm = async (examIds: string[], term: TermEnum) => {
    const exams = await prisma.exam.findMany({
      where: { id: { in: examIds }, term },
      select: { id: true },
    });

    const foundIds = new Set(exams.map((exam) => exam.id));
    const missingIds = examIds.filter((id) => !foundIds.has(id));

    if (missingIds.length > 0) {
      throw new NotFoundException(`Exams not found in the ${term} term: ${missingIds.join(', ')}`, {
        code: ERROR_CODES.EXAM.NOT_FOUND,
      });
    }
  };
}

export const examSessionService = new ExamSessionService();
