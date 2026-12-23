import { asyncHandler } from '@/core/async-handler';
import { authMiddleware } from '@/middlewares/app/authenticate';
import requireUserRoles from '@/middlewares/app/requirePermission.middleware';
import { validateMiddleware } from '@/middlewares/validate.middleware';
import type { AccessTokenPayload } from '@/modules/auth/jwt.service';
import {
  apiCursorResponseSchema,
  apiNullableDataResponseSchema,
  apiPaginatedDataResponseSchema,
  apiSimpleDataResponseSchema,
  type ApiCursorResponse,
  type ApiNullableDataResponse,
  type ApiPaginatedDataResponse,
  type ApiSimpleDataResponse,
} from '@/types/api/apiEnvelopRes';
import type { AuthRequest } from '@/types/api/authRequest';
import type { RouteParameter } from '@asteasolutions/zod-to-openapi/dist/openapi-registry';
import type { UserRole } from '@bac/db2/prisma';
import type { NextFunction, Request, Response, Router } from 'express';
import { z, type ZodArray, type ZodType } from 'zod';
import { bearerAuth, serverRegistry } from '.';

type ListItem<TList> = TList extends readonly (infer TItem)[] ? TItem : never;

/** Body sent by the controller for each `responseType`. `TData` is the inferred `response` schema. */
type ResponseEnvelope<TData> = {
  simple: ApiSimpleDataResponse<TData>;
  nullable: ApiNullableDataResponse<TData>;
  paginated: ApiPaginatedDataResponse<ListItem<TData>>;
  cursor: ApiCursorResponse<ListItem<TData>>;
  /** Raw bytes (an image, a file), no JSON envelope. The controller sets the Content-Type. */
  binary: Buffer;
};

/** Same envelopes as `ResponseEnvelope`, as schemas for the OpenAPI spec. */
const envelopeSchemas = {
  simple: apiSimpleDataResponseSchema,
  nullable: apiNullableDataResponseSchema,
  paginated: (schema: ZodType) => apiPaginatedDataResponseSchema(schema as ZodArray),
  cursor: (schema: ZodType) => apiCursorResponseSchema(schema as ZodArray),
  binary: (schema: ZodType) => schema,
};

/** Schema for the `response` of a `binary` route. */
export const binaryResponseSchema = z.string().meta({ format: 'binary' });

export type ResponseType = keyof typeof envelopeSchemas;

export type ApiRoute<
  TBody extends z.ZodType = z.ZodType<unknown>,
  TParams extends z.ZodType = z.ZodType<Request['params']>,
  TQuery extends z.ZodType = z.ZodType<Request['query']>,
  TAuth extends boolean = true,
  TResBody extends z.ZodType = z.ZodType,
  TResponseType extends ResponseType = 'simple',
> = {
  router: Router;
  method: 'get' | 'post' | 'put' | 'patch' | 'delete';
  path: string;
  openapiPath: string;

  operationId: string;
  summary?: string;
  description?: string;
  tags?: string[];

  auth: TAuth;
  userRoles: UserRole[];
  middlewares?: ((req: AuthRequest, res: Response, next: NextFunction) => void)[];

  validate: {
    body?: TBody;
    params?: TParams;
    query?: TQuery;
  };

  request?: {
    headers?: RouteParameter;
    params?: RouteParameter;
    query?: RouteParameter;
    body?: ZodType;
  };

  /**
   * Envelope the response is sent in.
   * @default 'simple'
   */
  responseType?: TResponseType;

  /** Schema of the `data` field. For `paginated` and `cursor`, this is the list schema. */
  response: TResBody;

  controller: (
    req: Request<z.infer<TParams>, unknown, z.infer<TBody>, z.infer<TQuery>> & {
      user: TAuth extends true ? AccessTokenPayload : never;
    },
    res: Response<ResponseEnvelope<z.infer<TResBody>>[TResponseType]>,
    next: NextFunction,
  ) => Promise<void>;
};

const registerOpenApiRoute = <
  TBody extends z.ZodType = z.ZodType<unknown>,
  TParams extends z.ZodType = z.ZodType<Request['params']>,
  TQuery extends z.ZodType = z.ZodType<Request['query']>,
  TAuth extends boolean = true,
  TResBody extends z.ZodType = z.ZodType,
  TResponseType extends ResponseType = 'simple',
>(
  params: ApiRoute<TBody, TParams, TQuery, TAuth, TResBody, TResponseType>,
) => {
  const wrapInEnvelope = envelopeSchemas[params.responseType ?? 'simple'];

  serverRegistry.registerPath({
    method: params.method,
    path: params.openapiPath,
    operationId: params.operationId,
    summary: params.summary,
    description: params.description,
    tags: params.tags,
    security: params.auth ? [{ [bearerAuth.name]: [] }] : undefined,

    request: {
      headers: params.request?.headers,
      params: params.validate.params as RouteParameter,
      query: params.validate.query as RouteParameter,
      body: params.validate.body
        ? {
            content: {
              'application/json': {
                schema: params.validate.body,
              },
            },
          }
        : undefined,
    },

    // Convert schemas into valid OpenAPI response content objects
    responses: {
      '2XX': {
        description: 'Success',
        content: {
          [params.responseType === 'binary' ? 'application/octet-stream' : 'application/json']: {
            // Only success responses use the envelope, errors have their own shape.
            schema: wrapInEnvelope(params.response),
          },
        },
      },
    },
  });
};

export const defineRoute = <
  TBody extends z.ZodType = z.ZodType<unknown>,
  TParams extends z.ZodType = z.ZodType<Request['params']>,
  TQuery extends z.ZodType = z.ZodType<Request['query']>,
  TAuth extends boolean = true,
  TResBody extends z.ZodType = z.ZodType,
  TResponseType extends ResponseType = 'simple',
>(
  params: ApiRoute<TBody, TParams, TQuery, TAuth, TResBody, TResponseType>,
) => {
  const routerWithMethod = params.router[params.method].bind(params.router);

  let middlewares: ((req: any, res: Response, next: NextFunction) => void)[] = [];

  if (params.auth) middlewares.push(authMiddleware);
  if (Object.keys(params.validate).length > 0) middlewares.push(validateMiddleware(params.validate));
  if (params.userRoles.length > 0) middlewares.push(requireUserRoles(params.userRoles));
  if (params.middlewares) middlewares = middlewares.concat(params.middlewares);

  const requestHandler = asyncHandler(params.controller);
  routerWithMethod(params.path, ...middlewares, requestHandler);

  registerOpenApiRoute(params);

  return params;
};
