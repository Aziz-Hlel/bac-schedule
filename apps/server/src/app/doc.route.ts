import openApiDoc from '@/openapi/generate';
import { apiReference } from '@scalar/express-api-reference';
import { Router } from 'express';
import helmet from 'helmet';
import { randomBytes } from 'node:crypto';

const openApiRouter = Router();

openApiRouter.get('/openapi.json', (_req, res) => {
  res.json(openApiDoc);
});

// The global helmet CSP blocks Scalar's inline and CDN scripts,
// so allow them on this page only, through a per-request nonce.
openApiRouter.use('/', (req, res, next) => {
  const nonce = randomBytes(16).toString('base64');

  helmet.contentSecurityPolicy({
    directives: { scriptSrc: ["'self'", `'nonce-${nonce}'`] },
  })(req, res, (err?: unknown) => {
    if (err) return next(err);

    apiReference({
      content: openApiDoc,
      theme: 'purple',
      darkMode: true,
      nonce,
    })(req as never, res, next);
  });
});

export default openApiRouter;
