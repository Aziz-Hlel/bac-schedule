import { pinoHttpMiddleware } from '@/config/pinoHttp';
import { compressionMiddleware } from '@/middleware/compression.middleware';
import express, { NextFunction, Request, Response } from 'express';
import { configureCors } from '../config/cors';
import { configureSecurity } from '../config/security';
import { globalErrorHandler } from '../middleware/error.middleware';
import { AppRouter } from './routes';

export function createExpressApp() {
  const app = express();

  app.set('trust proxy', 1);

  app.use(express.json({ limit: '10mb' }));

  app.use(express.urlencoded({ limit: '10mb', extended: true }));

  app.use(...configureSecurity());

  app.use(configureCors());

  app.use(pinoHttpMiddleware);

  app.use(compressionMiddleware);

  app.use('/api', AppRouter);

  app.use((req: Request, res: Response, _: NextFunction) => {
    res.status(404).json({
      success: false,
      message: `Route ${req.method} ${req.originalUrl} not found`,
    });
  });

  app.use(globalErrorHandler);

  return app;
}
