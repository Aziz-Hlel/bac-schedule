import prisma from '@/db';
import { isUniqueViolation } from '@/db/errors/helper';
import { escapeLike } from '@/db/escapeLike';
import { ConflictException, ForbiddenException, NotFoundException } from '@/exceptions';
import { PageMapper } from '@/mapper/page.mapper';
import type { Principal } from '@/types/api/authRequest';
import { ERROR_CODES } from '@bac/contracts2/exceptions/codes';
import type { CreateSchoolReq } from '@bac/contracts2/schemas/school/create-school.req';
import type { SchoolQueryParamsTypes } from '@bac/contracts2/schemas/school/get-schools-query-params.req';
import type { SchoolRes } from '@bac/contracts2/schemas/school/school.res';
import type { UpdateSchoolReq } from '@bac/contracts2/schemas/school/update-school.req';
import type { Page } from '@bac/contracts2/types/Page';
import type { Prisma } from '@bac/db2/prisma';
import { SchoolMapper } from './school.mapper';
import { schoolPolicy } from './school.policy';

class SchoolService {
  listAll = async (query: SchoolQueryParamsTypes['Query']): Promise<Page<SchoolRes>> => {
    const where: Prisma.SchoolWhereInput = {};

    if (query.search) {
      const contains = escapeLike(query.search);
      where.OR = [{ name: { contains, mode: 'insensitive' } }, { publicId: { contains, mode: 'insensitive' } }];
    }

    const [schools, totalElements] = await Promise.all([
      prisma.school.findMany({
        where,
        // `id` breaks ties, otherwise schools with the same value can repeat or go missing between pages.
        orderBy: [{ [query.sortBy]: query.order }, { id: query.order }],
        skip: (query.page - 1) * query.size,
        take: query.size,
      }),
      prisma.school.count({ where }),
    ]);

    return PageMapper.toPageRes({
      query,
      totalElements,
      data: schools.map(SchoolMapper.toRes),
    });
  };

  create = async (ownerId: string, data: CreateSchoolReq) => {
    try {
      await prisma.school.create({
        data: { ...data, ownerId },
        select: { id: true },
      });
    } catch (error) {
      // `ownerId` is the only unique field a request can hit: a user owns at most one school.
      if (isUniqueViolation(error)) {
        throw new ConflictException('You already have a school', {
          code: ERROR_CODES.SCHOOL.ALREADY_EXISTS,
          internalLog: { reason: 'User already has a school', ownerId },
        });
      }
      throw error;
    }

    return null;
  };

  getMine = async (ownerId: string): Promise<SchoolRes> => {
    const school = await prisma.school.findUnique({
      where: { ownerId },
    });

    if (!school) {
      throw new NotFoundException('You do not have a school yet', {
        code: ERROR_CODES.SCHOOL.NOT_FOUND,
      });
    }

    return SchoolMapper.toRes(school);
  };

  getById = async (id: string, user: Principal): Promise<SchoolRes> => {
    const school = await prisma.school.findUnique({
      where: { id },
    });

    if (!school) {
      throw new NotFoundException(`School with id ${id} not found`, {
        code: ERROR_CODES.SCHOOL.NOT_FOUND,
      });
    }

    if (!schoolPolicy.canRead(user, school)) {
      throw new ForbiddenException('You can only access your own school');
    }

    return SchoolMapper.toRes(school);
  };

  update = async (id: string, user: Principal, data: UpdateSchoolReq) => {
    const school = await prisma.school.findUnique({
      where: { id },
      select: { ownerId: true },
    });

    if (!school) {
      throw new NotFoundException(`School with id ${id} not found`, {
        code: ERROR_CODES.SCHOOL.NOT_FOUND,
      });
    }

    if (!schoolPolicy.canUpdate(user, school)) {
      throw new ForbiddenException('You can only update your own school');
    }

    await prisma.school.update({
      where: { id },
      data,
      select: { id: true },
    });

    return null;
  };

  delete = async (id: string) => {
    // `deleteMany` returns a count instead of throwing when the school doesn't exist.
    const { count } = await prisma.school.deleteMany({
      where: { id },
    });

    if (count === 0) {
      throw new NotFoundException(`School with id ${id} not found`, {
        code: ERROR_CODES.SCHOOL.NOT_FOUND,
      });
    }

    return null;
  };
}

export const schoolService = new SchoolService();
