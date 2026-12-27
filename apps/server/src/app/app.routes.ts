import authRouter from '@/modules/auth/auth.routes';
import classroomRouter from '@/modules/classroom/classroom.routes';
import examSessionRouter from '@/modules/exam-session/exam-session.routes';
import examSupervisionRouter from '@/modules/exam-supervision/exam-supervision.routes';
import teacherSupervisionRouter from '@/modules/exam-supervision/teacher-supervision.routes';
import examRouter from '@/modules/exam/exam.routes';
import healthRouter from '@/modules/health/health.routes';
import profileRouter from '@/modules/profile/profile.routes';
import schoolRouter from '@/modules/school/school.routes';
import systemSettingRouter from '@/modules/system-setting/system-setting.routes';
import teacherRouter from '@/modules/teacher/teacher.routes';
import { Router } from 'express';

const appRoutes = Router();

appRoutes.use('/auth', authRouter);
appRoutes.use('/exams', examRouter);
appRoutes.use('/health', healthRouter);
appRoutes.use('/profiles', profileRouter);
appRoutes.use('/schools', schoolRouter);
appRoutes.use('/schools/:schoolId/classrooms', classroomRouter);
appRoutes.use('/schools/:schoolId/classrooms/:classroomId/exam-sessions', examSessionRouter);
appRoutes.use('/schools/:schoolId/exam-sessions/:examSessionId/supervisions', examSupervisionRouter);
appRoutes.use('/schools/:schoolId/teachers', teacherRouter);
appRoutes.use('/schools/:schoolId/teachers/:teacherId/supervisions', teacherSupervisionRouter);
appRoutes.use('/system-settings', systemSettingRouter);

export default appRoutes;
