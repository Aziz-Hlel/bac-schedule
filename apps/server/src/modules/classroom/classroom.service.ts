import prisma from '@/db';
import { isUniqueViolation } from '@/db/errors/helper';
import { escapeLike } from '@/db/escapeLike';
import { ConflictException, NotFoundException } from '@/exceptions';
import { PageMapper } from '@/mapper/page.mapper';
import { ERROR_CODES } from '@bac/contracts2/exceptions/codes';
import type { ClassroomSummaryRes } from '@bac/contracts2/schemas/classroom/classroom-summary.res';
import type { ClassroomRes } from '@bac/contracts2/schemas/classroom/classroom.res';
import type { CreateClassroomReq } from '@bac/contracts2/schemas/classroom/create-classroom.req';
import type { ListClassroomQueryParams } from '@bac/contracts2/schemas/classroom/list-classrooms-query-params.req';
import type { UpdateClassroomReq } from '@bac/contracts2/schemas/classroom/update-classroom.req';
import type { Page } from '@bac/contracts2/types/Page';
import type { Prisma } from '@bac/db2/prisma';
import { ClassroomMapper } from './classroom.mapper';
import { classroomSummarySelect } from './classroom.select';

/** Access to the school is checked before, by the `canAccessSchool` middleware on the routes. */
class ClassroomService {
  list = async (schoolId: string, query: ListClassroomQueryParams): Promise<Page<ClassroomSummaryRes>> => {
    const where: Prisma.ClassroomWhereInput = { schoolId };

    if (query.search) {
      where.name = { contains: escapeLike(query.search), mode: 'insensitive' };
    }

    const [classrooms, totalElements] = await Promise.all([
      prisma.classroom.findMany({
        where,
        // `id` breaks ties, otherwise classrooms with the same value can repeat or go missing between pages.
        orderBy: [{ [query.sortBy]: query.order }, { id: query.order }],
        skip: (query.page - 1) * query.size,
        take: query.size,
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

  getById = async (id: string, schoolId: string): Promise<ClassroomRes> => {
    // `schoolId` in the filter: a classroom of another school is treated as not found.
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
      // `schoolId` in the filter: a classroom of another school is treated as not found.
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
    // `deleteMany` returns a count instead of throwing when the school has no such classroom.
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
