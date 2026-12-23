import { z } from 'zod';
import { baseQueryParamsSchema } from '../../request-parameters/query-params.base-schema';
import type { SchoolRes } from './school.res';

type TableRowType = SchoolRes;
type TableRowKeys = keyof TableRowType;

const sortableFields = ['createdAt', 'updatedAt', 'name'] as const satisfies TableRowKeys[];
const filterableFields = [] as const satisfies TableRowKeys[];

const schema = z.object({
  ...baseQueryParamsSchema.shape,
  sortBy: z.enum(sortableFields).default('createdAt'),
});

type QueryType = z.infer<typeof schema>;

const defaultQuery = {
  page: 1,
  size: 10,
  sortBy: 'createdAt',
  order: 'desc',
  search: undefined,
} as const satisfies QueryType;

export const schoolQueryParams = {
  schema,
  defaultQuery,
  sortableFields,
  filterableFields,
};

export type SchoolQueryParamsTypes = {
  TableRow: TableRowType;
  TableKeys: TableRowKeys;
  Query: QueryType;
  SortableFields: (typeof schoolQueryParams.sortableFields)[number];
  FilterableFields: (typeof schoolQueryParams.filterableFields)[number];
};
