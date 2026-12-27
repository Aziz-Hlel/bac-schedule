import prisma from '@/db';
import { isUniqueViolation } from '@/db/errors/helper';
import { ConflictException, NotFoundException } from '@/exceptions';
import { PageMapper } from '@/mapper/page.mapper';
import { ERROR_CODES } from '@bac/contracts2/exceptions/codes';
import type { CreateExamReq } from '@bac/contracts2/schemas/exam/create-exam.req';
import type { ExamSummaryRes } from '@bac/contracts2/schemas/exam/exam-summary.res';
import type { ExamRes } from '@bac/contracts2/schemas/exam/exam.res';
import type { ListExamByMajorRes } from '@bac/contracts2/schemas/exam/list-exam-by-major.res';
import type { ListExamByMajorQueryParams } from '@bac/contracts2/schemas/exam/list-exams-by-major-query-params.req';
import type { ListExamQueryParams } from '@bac/contracts2/schemas/exam/list-exams-query-params.req';
import type { UpdateExamReq } from '@bac/contracts2/schemas/exam/update-exam.req';
import type { Page } from '@bac/contracts2/types/Page';
import type { Prisma } from '@bac/db2/prisma';
import { systemSettingService } from '../system-setting/system-setting.service';
import { ExamMapper } from './exam.mapper';
import { examSummarySelect } from './exam.select';

class ExamService {
  list = async (query: ListExamQueryParams): Promise<Page<ExamSummaryRes>> => {
    // A filter that wasn't sent is `undefined`, which Prisma ignores.
    const where: Prisma.ExamWhereInput = { term: query.term, major: query.major };

    const orderBy: Prisma.ExamOrderByWithRelationInput[] = [
      { [query.sortBy]: query.order },
      { startTime: query.order },
      { id: query.order },
    ];
    const skip = (query.page - 1) * query.size;
    const take = query.size;

    const [exams, totalElements] = await Promise.all([
      prisma.exam.findMany({
        where,
        orderBy,
        skip,
        take,
        select: examSummarySelect,
      }),
      prisma.exam.count({ where }),
    ]);

    return PageMapper.toPageRes({
      query,
      totalElements,
      data: exams.map(ExamMapper.toSummaryRes),
    });
  };

  /** All the exams of a term, in timetable order for each major. */
  listByMajor = async (query: ListExamByMajorQueryParams): Promise<ListExamByMajorRes> => {
    const term = query.term ?? (await systemSettingService.getCurrentTerm());

    const where: Prisma.ExamWhereInput = { term };
    const orderBy: Prisma.ExamOrderByWithRelationInput[] = [{ date: 'asc' }, { startTime: 'asc' }, { id: 'asc' }];

    const exams = await prisma.exam.findMany({
      where,
      orderBy,
      select: examSummarySelect,
    });

    // Start with every major, so the ones without exams get an empty list.
    const examsByMajor: ListExamByMajorRes = {
      COMPUTER_SCIENCE: [],
      MATH: [],
      SCIENCE: [],
      LETTRE: [],
      TECHNIQUE: [],
      ECO: [],
      SPORT: [],
      ELECTIVE: [],
    };

    for (const exam of exams) {
      examsByMajor[exam.major].push(ExamMapper.toSummaryRes(exam));
    }

    return examsByMajor;
  };

  getById = async (id: string): Promise<ExamRes> => {
    const exam = await prisma.exam.findUnique({
      where: { id },
    });

    if (!exam) throw this.notFound(id);

    return ExamMapper.toRes(exam);
  };

  create = async (data: CreateExamReq) => {
    try {
      await prisma.exam.create({
        data: ExamMapper.toDbData(data),
        select: { id: true },
      });
    } catch (error) {
      if (isUniqueViolation(error)) throw this.alreadyExists(data);
      throw error;
    }

    return null;
  };

  update = async (id: string, data: UpdateExamReq) => {
    try {
      // `updateMany` returns a count instead of throwing when the exam doesn't exist.
      const { count } = await prisma.exam.updateMany({
        where: { id },
        data: ExamMapper.toDbData(data),
      });

      if (count === 0) throw this.notFound(id);
    } catch (error) {
      if (isUniqueViolation(error)) throw this.alreadyExists(data);
      throw error;
    }

    return null;
  };

  delete = async (id: string) => {
    // `deleteMany` returns a count instead of throwing when the exam doesn't exist.
    const { count } = await prisma.exam.deleteMany({
      where: { id },
    });

    if (count === 0) throw this.notFound(id);

    return null;
  };

  private notFound(id: string) {
    return new NotFoundException(`Exam with id ${id} not found`, {
      code: ERROR_CODES.EXAM.NOT_FOUND,
    });
  }

  private alreadyExists({ major, term, subject }: CreateExamReq) {
    return new ConflictException(`There is already a ${subject} exam for ${major} in the ${term} term`, {
      code: ERROR_CODES.EXAM.ALREADY_EXISTS,
    });
  }
}

export const examService = new ExamService();
