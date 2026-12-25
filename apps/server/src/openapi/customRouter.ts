import { Router, type Request } from 'express';
import type { z } from 'zod';
import { defineRoute, type ApiRoute, type ResponseType } from './defineRoute';

type Method = ApiRoute['method'];
type RoutePath = `/${string}`;

/** Documentation fields, passed to `.openapi()`. */
type RouteDocs = Pick<ApiRoute, 'operationId' | 'summary' | 'description' | 'tags'>;

/** Everything else, passed to `.define()`. */
type RouteDefinition<
  TBody extends z.ZodType,
  TParams extends z.ZodType,
  TQuery extends z.ZodType,
  TAuth extends boolean,
  TResBody extends z.ZodType,
  TResponseType extends ResponseType,
> = Omit<
  ApiRoute<TBody, TParams, TQuery, TAuth, TResBody, TResponseType>,
  'router' | 'method' | 'path' | 'openapiPath' | keyof RouteDocs
>;

/**
 * Express router whose routes are also added to the OpenAPI spec.
 *
 * `basePath` is the prefix the router is mounted on in `app.routes.ts`.
 * It is only used for the docs, so the two must match.
 *
 * @example
 * const router = new CustomRouter('/schools');
 *
 * router
 *   .get('/:id') // documented as /api/schools/{id}
 *   .openapi({
 *     operationId: 'getSchool',
 *     summary: 'Get a school',
 *     tags: [API_TAGS.SCHOOLS],
 *   })
 *   .define({
 *     auth: true,
 *     userRoles: [],
 *     validate: { params: schoolParamsSchema },
 *     responseType: 'simple', // default, or 'nullable' | 'paginated' | 'cursor' | 'binary'
 *     response: schoolResSchema,
 *     controller: async (req, res) => { ... },
 *   });
 *
 * const schoolRouter = router.getRouter();
 * export default schoolRouter;
 */
export class CustomRouter {
  // mergeParams: gives nested routers the params of their mount path, e.g. `:schoolId`.
  private readonly router = Router({ mergeParams: true });
  private readonly serverPrefix: string = '/api';

  constructor(private readonly basePath: RoutePath) {}

  get(path: RoutePath) {
    return this.createRoute('get', path);
  }

  post(path: RoutePath) {
    return this.createRoute('post', path);
  }

  put(path: RoutePath) {
    return this.createRoute('put', path);
  }

  patch(path: RoutePath) {
    return this.createRoute('patch', path);
  }

  delete(path: RoutePath) {
    return this.createRoute('delete', path);
  }

  getRouter(): Router {
    return this.router;
  }

  /** The route is only registered once `.define()` is called. */
  private createRoute(method: Method, path: RoutePath) {
    return {
      openapi: (docs: RouteDocs) => ({
        define: <
          TBody extends z.ZodType = z.ZodType<unknown>,
          TParams extends z.ZodType = z.ZodType<Request['params']>,
          TQuery extends z.ZodType = z.ZodType<Request['query']>,
          TAuth extends boolean = true,
          TResBody extends z.ZodType = z.ZodType,
          TResponseType extends ResponseType = 'simple',
        >(
          definition: RouteDefinition<TBody, TParams, TQuery, TAuth, TResBody, TResponseType>,
        ): void => {
          defineRoute<TBody, TParams, TQuery, TAuth, TResBody, TResponseType>({
            ...definition,
            ...docs,
            router: this.router,
            method,
            path,
            openapiPath: this.toOpenapiPath(path),
          });
        },
      }),
    };
  }

  /** `/:id` on `/schools` becomes `/api/schools/{id}`, and `/` becomes `/api/schools`. */
  private toOpenapiPath(path: RoutePath): string {
    const fullBasePath = `${this.serverPrefix}${this.basePath}`;
    const fullPath = path === '/' ? fullBasePath : `${fullBasePath}${path}`;

    return fullPath.replace(/:(\w+)/g, '{$1}');
  }
}
