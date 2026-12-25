import prisma from '@/db';
import { isUniqueViolation } from '@/db/errors/helper';
import { ConflictException, NotFoundException } from '@/exceptions';
import { ERROR_CODES } from '@bac/contracts2/exceptions/codes';
import type { CreateClassroomReq } from '@bac/contracts2/schemas/classroom/create-classroom.req';
import type { UpdateClassroomReq } from '@bac/contracts2/schemas/classroom/update-classroom.req';

/** Access to the school is checked before, by the `canAccessSchool` middleware on the routes. */
class ClassroomService {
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

  private nameAlreadyUsed(name: string) {
    return new ConflictException(`This school already has a classroom named "${name}"`, {
      code: ERROR_CODES.CLASSROOM.ALREADY_EXISTS,
    });
  }
}

export const classroomService = new ClassroomService();
