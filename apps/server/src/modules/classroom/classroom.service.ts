import prisma from '@/db';
import { isUniqueViolation } from '@/db/errors/helper';
import { escapeLike } from '@/db/escapeLike';
import { ConflictException, NotFoundException } from '@/exceptions';
import { PageMapper } from '@/mapper/page.mapper';
import { ERROR_CODES } from '@bac/contracts2/exceptions/codes';
import type { ClassroomExamSessionCountsRes } from '@bac/contracts2/schemas/classroom/classroom-exam-session-counts.res';
import type { ClassroomSummaryRes } from '@bac/contracts2/schemas/classroom/classroom-summary.res';
import type { ClassroomRes } from '@bac/contracts2/schemas/classroom/classroom.res';
import type { CreateClassroomReq } from '@bac/contracts2/schemas/classroom/create-classroom.req';
import type { ListClassroomExamSessionCountsQueryParams } from '@bac/contracts2/schemas/classroom/list-classroom-exam-session-counts-query-params.req';
import type { ListClassroomQueryParams } from '@bac/contracts2/schemas/classroom/list-classrooms-query-params.req';
import type { UpdateClassroomReq } from '@bac/contracts2/schemas/classroom/update-classroom.req';
import type { Page } from '@bac/contracts2/types/Page';
import type { Prisma } from '@bac/db2/prisma';
import { systemSettingService } from '../system-setting/system-setting.service';
import { ClassroomMapper } from './classroom.mapper';
import { classroomExamSessionCountsSelect, classroomSummarySelect } from './classroom.select';

class ClassroomService {
  list = async (schoolId: string, query: ListClassroomQueryParams): Promise<Page<ClassroomSummaryRes>> => {
    const where: Prisma.ClassroomWhereInput = { schoolId };

    if (query.search) {
      where.name = { contains: escapeLike(query.search), mode: 'insensitive' };
    }

    const orderBy: Prisma.ClassroomOrderByWithRelationInput[] = [{ [query.sortBy]: query.order }, { id: query.order }];
    const skip = (query.page - 1) * query.size;
    const take = query.size;

    const [classrooms, totalElements] = await Promise.all([
      prisma.classroom.findMany({
        where,
        orderBy,
        skip,
        take,
        select: classroomSummarySelect,
      }),
      prisma.classroom.count({ where }),
    ]);

    return PageMapper.toPageRes({
      query,
      totalElements,
      data: classrooms.map(ClassroomMapper.toSummaryRes),
    });
  };

  listWithExamSessionCounts = async (
    schoolId: string,
    query: ListClassroomExamSessionCountsQueryParams,
  ): Promise<Page<ClassroomExamSessionCountsRes>> => {
    const term = query.term ?? (await systemSettingService.getCurrentTerm());

    const where: Prisma.ClassroomWhereInput = { schoolId };

    if (query.search) {
      where.name = { contains: escapeLike(query.search), mode: 'insensitive' };
    }

    const orderBy: Prisma.ClassroomOrderByWithRelationInput[] = [{ [query.sortBy]: query.order }, { id: query.order }];
    const skip = (query.page - 1) * query.size;
    const take = query.size;

    const [classrooms, totalElements] = await Promise.all([
      prisma.classroom.findMany({
        where,
        orderBy,
        skip,
        take,
        select: classroomExamSessionCountsSelect(term),
      }),
      prisma.classroom.count({ where }),
    ]);

    return PageMapper.toPageRes({
      query,
      totalElements,
      data: classrooms.map(ClassroomMapper.toExamSessionCountsRes),
    });
  };

  getById = async (id: string, schoolId: string): Promise<ClassroomRes> => {
    const classroom = await prisma.classroom.findUnique({
      where: { id, schoolId },
    });

    if (!classroom) {
      throw new NotFoundException(`Classroom with id ${id} not found`, {
        code: ERROR_CODES.CLASSROOM.NOT_FOUND,
      });
    }

    return ClassroomMapper.toRes(classroom);
  };

  create = async (schoolId: string, data: CreateClassroomReq) => {
    try {
      await prisma.classroom.create({
        data: { ...data, schoolId },
        select: { id: true },
      });
    } catch (error) {
      if (isUniqueViolation(error)) throw this.nameAlreadyUsed(data.name);
      throw error;
    }

    return null;
  };

  update = async (id: string, schoolId: string, data: UpdateClassroomReq) => {
    try {
      const { count } = await prisma.classroom.updateMany({
        where: { id, schoolId },
        data,
      });

      if (count === 0) {
        throw new NotFoundException(`Classroom with id ${id} not found`, {
          code: ERROR_CODES.CLASSROOM.NOT_FOUND,
        });
      }
    } catch (error) {
      if (isUniqueViolation(error)) throw this.nameAlreadyUsed(data.name);
      throw error;
    }

    return null;
  };

  delete = async (id: string, schoolId: string) => {
    const { count } = await prisma.classroom.deleteMany({
      where: { id, schoolId },
    });

    if (count === 0) {
      throw new NotFoundException(`Classroom with id ${id} not found`, {
        code: ERROR_CODES.CLASSROOM.NOT_FOUND,
      });
    }

    return null;
  };

  private nameAlreadyUsed(name: string) {
    return new ConflictException(`This school already has a classroom named "${name}"`, {
      code: ERROR_CODES.CLASSROOM.ALREADY_EXISTS,
    });
  }
}

export const classroomService = new ClassroomService();
