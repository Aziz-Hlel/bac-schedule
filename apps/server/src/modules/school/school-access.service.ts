import prisma from '@/db';
import { ForbiddenException, NotFoundException } from '@/exceptions';
import type { Principal } from '@/types/api/authRequest';
import { ERROR_CODES } from '@bac/contracts2/exceptions/codes';
import { schoolPolicy, type SchoolAction } from './school.policy';

/**
 * Single place that answers "can this user do this on this school?".
 * It loads what the rules need and throws, the rules themselves are in `schoolPolicy`.
 */
class SchoolAccessService {
  assertCan = async (action: SchoolAction, user: Principal, schoolId: string): Promise<void> => {
    const school = await prisma.school.findUnique({
      where: { id: schoolId },
      select: { ownerId: true },
    });

    if (!school) {
      throw new NotFoundException(`School with id ${schoolId} not found`, {
        code: ERROR_CODES.SCHOOL.NOT_FOUND,
      });
    }

    const policy = schoolPolicy[action];
    if (!policy(user, school)) {
      throw new ForbiddenException('You can only access your own school');
    }
  };
}

export const schoolAccessService = new SchoolAccessService();
