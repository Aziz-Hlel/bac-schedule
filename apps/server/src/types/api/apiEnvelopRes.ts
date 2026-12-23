import type { Cursor } from '@bac/contracts2/types/Cursor';
import type { Pageable } from '@bac/contracts2/types/Page';
import { z } from 'zod';

// `satisfies` keeps these in sync with the types PageMapper / CursorMapper return.
export const pagePaginationSchema = z
  .object({
    number: z.number().int(),
    size: z.number().int(),
    offset: z.number().int(),
    pageSize: z.number().int(),
    totalElements: z.number().int(),
    totalPages: z.number().int(),
  })
  .meta({ id: 'PagePagination' }) satisfies z.ZodType<Pageable>;

export const cursorPaginationSchema = z
  .object({
    nextCursor: z.string().nullable(),
    hasNext: z.boolean(),
    limit: z.number().int(),
  })
  .meta({ id: 'CursorPagination' }) satisfies z.ZodType<Cursor<unknown>['pagination']>;

/** `{ message, data }` */
export const apiSimpleDataResponseSchema = <TData extends z.ZodType>(data: TData) =>
  z.object({
    message: z.string(),
    data,
  });

/** `{ message, data: T | null }`. Takes the non-null schema, e.g. `chatroomReadResSchema`. */
export const apiNullableDataResponseSchema = <TData extends z.ZodType>(data: TData) =>
  z.object({
    message: z.string(),
    // Not `data.nullable()`: zod-to-openapi drops the null from schemas that have an `id`.
    data: z.union([data, z.null()]),
  });

/** `{ message, data: [], pagination }`. Takes the list schema, e.g. `listDoctorResSchema`. */
export const apiPaginatedDataResponseSchema = <TList extends z.ZodArray>(data: TList) =>
  z.object({
    message: z.string(),
    data,
    pagination: pagePaginationSchema,
  });

/** `{ message, data: [], pagination }`. Takes the list schema, e.g. `listMessageResSchema`. */
export const apiCursorResponseSchema = <TList extends z.ZodArray>(data: TList) =>
  z.object({
    message: z.string(),
    data,
    pagination: cursorPaginationSchema,
  });

// `T` is the payload for simple and nullable responses, and a single item for the list ones.
export type ApiSimpleDataResponse<T> = z.infer<ReturnType<typeof apiSimpleDataResponseSchema<z.ZodType<T>>>>;

export type ApiNullableDataResponse<T> = z.infer<ReturnType<typeof apiNullableDataResponseSchema<z.ZodType<T>>>>;

export type ApiPaginatedDataResponse<T> = z.infer<
  ReturnType<typeof apiPaginatedDataResponseSchema<z.ZodArray<z.ZodType<T>>>>
>;

export type ApiCursorResponse<T> = z.infer<ReturnType<typeof apiCursorResponseSchema<z.ZodArray<z.ZodType<T>>>>>;
