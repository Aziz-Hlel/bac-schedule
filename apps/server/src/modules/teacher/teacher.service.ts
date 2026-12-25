import prisma from '@/db';
import { escapeLike } from '@/db/escapeLike';
import { NotFoundException } from '@/exceptions';
import { PageMapper } from '@/mapper/page.mapper';
import { ERROR_CODES } from '@bac/contracts2/exceptions/codes';
import type { CreateTeacherReq } from '@bac/contracts2/schemas/teacher/create-teacher.req';
import type { ListTeacherQueryParams } from '@bac/contracts2/schemas/teacher/list-teachers-query-params.req';
import type { TeacherSummaryRes } from '@bac/contracts2/schemas/teacher/teacher-summary.res';
import type { UpdateTeacherReq } from '@bac/contracts2/schemas/teacher/update-teacher.req';
import type { Page } from '@bac/contracts2/types/Page';
import type { Prisma } from '@bac/db2/prisma';
import { TeacherMapper } from './teacher.mapper';
import { teacherSummarySelect } from './teacher.select';

/** Access to the school is checked before, by the `canAccessSchool` middleware on the routes. */
class TeacherService {
  list = async (schoolId: string, query: ListTeacherQueryParams): Promise<Page<TeacherSummaryRes>> => {
    const where: Prisma.TeacherWhereInput = { schoolId };

    if (query.search) {
      // Every word must match one of the fields, so a full name ("Ali Trabelsi") is found in any order.
      where.AND = query.search.split(/\s+/).map((word) => {
        const contains = escapeLike(word);

        return {
          OR: [
            { firstName: { contains, mode: 'insensitive' } },
            { lastName: { contains, mode: 'insensitive' } },
            { publicId: { contains, mode: 'insensitive' } },
          ],
        };
      });
    }

    const [teachers, totalElements] = await Promise.all([
      prisma.teacher.findMany({
        where,
        // `id` breaks ties, otherwise teachers with the same value can repeat or go missing between pages.
        orderBy: [{ [query.sortBy]: query.order }, { id: query.order }],
        skip: (query.page - 1) * query.size,
        take: query.size,
        select: teacherSummarySelect,
      }),
      prisma.teacher.count({ where }),
    ]);

    return PageMapper.toPageRes({
      query,
      totalElements,
      data: teachers.map(TeacherMapper.toSummaryRes),
    });
  };

  create = async (schoolId: string, data: CreateTeacherReq) => {
    await prisma.teacher.create({
      data: { ...data, schoolId },
      select: { id: true },
    });

    return null;
  };

  update = async (id: string, schoolId: string, data: UpdateTeacherReq) => {
    // `schoolId` in the filter: a teacher of another school is treated as not found.
    const { count } = await prisma.teacher.updateMany({
      where: { id, schoolId },
      data,
    });

    if (count === 0) {
      throw new NotFoundException(`Teacher with id ${id} not found`, {
        code: ERROR_CODES.TEACHER.NOT_FOUND,
      });
    }

    return null;
  };
}

export const teacherService = new TeacherService();
