import authRouter from '@/modules/auth/auth.routes';
import classroomRouter from '@/modules/classroom/classroom.routes';
import healthRouter from '@/modules/health/health.routes';
import profileRouter from '@/modules/profile/profile.routes';
import schoolRouter from '@/modules/school/school.routes';
import teacherRouter from '@/modules/teacher/teacher.routes';
import { Router } from 'express';

const appRoutes = Router();

appRoutes.use('/auth', authRouter);
appRoutes.use('/health', healthRouter);
appRoutes.use('/profiles', profileRouter);
appRoutes.use('/schools', schoolRouter);
appRoutes.use('/schools/:schoolId/classrooms', classroomRouter);
appRoutes.use('/schools/:schoolId/teachers', teacherRouter);

export default appRoutes;
