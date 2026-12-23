import authRouter from '@/modules/auth/auth.routes';
import healthRouter from '@/modules/health/health.routes';
import { Router } from 'express';

const appRoutes = Router();

appRoutes.use('/auth', authRouter);
appRoutes.use('/health', healthRouter);

export default appRoutes;
