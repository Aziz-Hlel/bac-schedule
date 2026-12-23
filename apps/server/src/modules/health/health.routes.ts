import { route } from '@/openapi/routeBuilder';
import { API_TAGS } from '@bac/contracts2/constants/api-tags';
import { healthResSchema } from '@bac/contracts2/schemas/health/health.res';
import express from 'express';

const healthRouter = express.Router();

// GET /api/health
route()
  .router(healthRouter)
  .method('get')
  .path('/')
  .openapiPath('/api/health')
  .operationId('getHealth')
  .summary('Health check')
  .tags(API_TAGS.HEALTH)
  .define({
    auth: false,
    userRoles: [],
    validate: {},
    response: healthResSchema,

    controller: async (_req, res) => {
      res.json({
        message: 'i feel good !',
        data: { uptime: process.uptime() },
      });
    },
  });

export default healthRouter;
