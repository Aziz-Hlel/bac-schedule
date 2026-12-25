import { CustomRouter } from '@/openapi/customRouter';
import { API_TAGS } from '@bac/contracts2/constants/api-tags';
import { healthResSchema } from '@bac/contracts2/schemas/health/health.res';

const router = new CustomRouter('/health');

// GET /api/health
router
  .get('/')
  .openapi({
    operationId: 'getHealth',
    summary: 'Health check',
    tags: [API_TAGS.HEALTH],
  })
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

const healthRouter = router.getRouter();
export default healthRouter;
