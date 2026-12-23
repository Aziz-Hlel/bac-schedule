import authRouter from '@/modules/auth/auth.routes';
import healthRouter from '@/modules/health/health.routes';
import schoolRouter from '@/modules/school/school.routes';
import { Router } from 'express';

const appRoutes = Router();

appRoutes.use('/auth', authRouter);
appRoutes.use('/health', healthRouter);
appRoutes.use('/schools', schoolRouter);

export default appRoutes;
