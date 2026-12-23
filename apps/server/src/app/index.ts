import { compressionMiddleware } from '@/middlewares/core/compression';
import { corsMiddleware } from '@/middlewares/core/cors.middleware';
import { securityMiddleware } from '@/middlewares/core/security.middleware';
import { globalErrorHandler } from '@/middlewares/error.middleware';
import pinoHttpLoggerMiddleware from '@/middlewares/logger.middleware';
import notFoundHandler from '@/middlewares/notFoundHandler';
import cookieParser from 'cookie-parser';
import express from 'express';
import appRoutes from './app.routes';
import openApiRouter from './doc.route';

export function createExpressApp() {
  const app = express();

  app.set('trust proxy', 1);

  app.use(express.json({ limit: '10mb' }));

  app.use(express.urlencoded({ limit: '10mb', extended: true }));

  app.use(cookieParser());

  app.use(securityMiddleware());

  app.use(corsMiddleware());

  app.use(pinoHttpLoggerMiddleware);

  app.use(compressionMiddleware);

  // Under /api because the reverse proxy only forwards /api/*
  app.use('/api/docs', openApiRouter);

  app.use('/api', appRoutes);

  app.use(notFoundHandler);

  app.use(globalErrorHandler);

  return app;
}
