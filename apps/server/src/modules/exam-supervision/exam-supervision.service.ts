import prisma from '@/db';
import { ConflictException, NotFoundException } from '@/exceptions';
import { ERROR_CODES } from '@bac/contracts2/exceptions/codes';
import type { SetExamSupervisionsReq } from '@bac/contracts2/schemas/exam-supervision/set-exam-supervisions.req';
import type { TeacherSupervisionRes } from '@bac/contracts2/schemas/exam-supervision/teacher-supervision.res';
import { SupervisorRole, type Exam, type Prisma } from '@bac/db2/prisma';
import { ExamSupervisionMapper } from './exam-supervision.mapper';
import { teacherSupervisionSelect } from './exam-supervision.select';

class ExamSupervisionService {
  listForTeacher = async (teacherId: string, schoolId: string): Promise<TeacherSupervisionRes[]> => {
    await this.assertTeachersInSchool([teacherId], schoolId);

    const where: Prisma.ExamSupervisionWhereInput = { supervisorId: teacherId };
    const orderBy: Prisma.ExamSupervisionOrderByWithRelationInput[] = [
      { examSession: { exam: { date: 'asc' } } },
      { examSession: { exam: { startTime: 'asc' } } },
      { id: 'asc' },
    ];

    const supervisions = await prisma.examSupervision.findMany({
      where,
      orderBy,
      select: teacherSupervisionSelect,
    });

    return supervisions.map(ExamSupervisionMapper.toTeacherSupervisionRes);
  };

  setForSession = async (examSessionId: string, schoolId: string, data: SetExamSupervisionsReq) => {
    const roles = [
      { role: SupervisorRole.PRIMARY_MALE, supervisorId: data.primaryMaleId },
      { role: SupervisorRole.PRIMARY_FEMALE, supervisorId: data.primaryFemaleId },
      { role: SupervisorRole.SECONDARY, supervisorId: data.secondaryId },
    ];
    // Empty roles don't get a row.
    const supervisions = roles.flatMap(({ role, supervisorId }) =>
      supervisorId ? [{ examSessionId, supervisorId, role }] : [],
    );
    const supervisorIds = supervisions.map((supervision) => supervision.supervisorId);

    const session = await prisma.examSession.findUnique({
      where: { id: examSessionId, classroom: { schoolId } },
      select: { exam: { select: { date: true, startTime: true, endTime: true } } },
    });

    if (!session) {
      throw new NotFoundException(`Exam session with id ${examSessionId} not found`, {
        code: ERROR_CODES.EXAM_SESSION.NOT_FOUND,
      });
    }

    await this.assertTeachersInSchool(supervisorIds, schoolId);
    await this.assertTeachersAvailable(supervisorIds, examSessionId, session.exam);

    await prisma.$transaction([
      prisma.examSupervision.deleteMany({ where: { examSessionId } }),
      prisma.examSupervision.createMany({ data: supervisions }),
    ]);

    return null;
  };

  private assertTeachersInSchool = async (teacherIds: string[], schoolId: string) => {
    const teachers = await prisma.teacher.findMany({
      where: { id: { in: teacherIds }, schoolId },
      select: { id: true },
    });

    const foundIds = new Set(teachers.map((teacher) => teacher.id));
    const missingIds = teacherIds.filter((id) => !foundIds.has(id));

    if (missingIds.length > 0) {
      throw new NotFoundException(`Teachers not found in this school: ${missingIds.join(', ')}`, {
        code: ERROR_CODES.TEACHER.NOT_FOUND,
      });
    }
  };

  /** A teacher can't supervise two sessions whose exams overlap. */
  private assertTeachersAvailable = async (
    teacherIds: string[],
    examSessionId: string,
    { date, startTime, endTime }: Pick<Exam, 'date' | 'startTime' | 'endTime'>,
  ) => {
    const busyTeachers = await prisma.teacher.findMany({
      where: {
        id: { in: teacherIds },
        supervisions: {
          some: {
            examSessionId: { not: examSessionId },
            examSession: { exam: { date, startTime: { lt: endTime }, endTime: { gt: startTime } } },
          },
        },
      },
      select: { firstName: true, lastName: true },
    });

    if (busyTeachers.length > 0) {
      const names = busyTeachers.map((teacher) => `${teacher.firstName} ${teacher.lastName}`).join(', ');

      throw new ConflictException(`Already supervising another exam at this time: ${names}`, {
        code: ERROR_CODES.EXAM_SUPERVISION.TEACHER_BUSY,
      });
    }
  };
}

export const examSupervisionService = new ExamSupervisionService();
