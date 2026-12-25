import type { AuthRequest } from '@/types/api/authRequest';
import type { NextFunction, Response } from 'express';
import z from 'zod';
import { schoolAccessService } from '../school-access.service';
import type { SchoolAction } from '../school.policy';

/** For routes nested under a school (`/schools/:schoolId/...`). */
const canAccessSchool = (action: SchoolAction, schoolIdKey: string = 'schoolId') => {
  return async (req: AuthRequest, _: Response, next: NextFunction) => {
    const schoolId = z.uuid().parse(req.params[schoolIdKey]);
    await schoolAccessService.assertCan(action, req.user, schoolId);

    return next();
  };
};

export default canAccessSchool;
