import z from 'zod';

export const baseQueryParamsSchema = z.object({
  page: z.coerce
    .number()
    .int()
    .positive()
    .catch(1) // missing or invalid page -> first page
    .meta({ type: 'integer', minimum: 1, default: 1 }), // zod-to-openapi can't read .catch() by itself

  size: z.coerce
    .number()
    .int()
    .min(5)
    .max(50)
    .catch(10)
    .meta({ type: 'integer', minimum: 5, maximum: 50, default: 10 }),

  order: z
    .enum(['asc', 'desc'])
    .catch('desc')
    .meta({ type: 'string', enum: ['asc', 'desc'], default: 'desc' }),

  search: z
    .string()
    .trim()
    .transform((v) => (v === '' ? undefined : v))
    .optional(),
});

export const generateSortByFieldSchema = <T extends readonly [string, ...string[]], K extends T[number]>(
  enumsArray: T,
  defaultValue: K,
) => {
  return z.enum(enumsArray).catch(defaultValue).meta({
    type: 'string',
    enum: enumsArray,
    default: defaultValue,
  });
};

export type BaseQueryParams = z.infer<typeof baseQueryParamsSchema>;
