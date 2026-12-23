import type { BaseQueryParams } from '@bac/contracts2/request-parameters/query-params.base-schema';
import type { Page } from '@bac/contracts2/types/Page';

export class PageMapper {
  static toPageRes<T>(params: { data: T[]; totalElements: number; query: BaseQueryParams }): Page<T> {
    const { data, totalElements, query: pagination } = params;

    return {
      data,
      pagination: {
        number: pagination.page,
        size: pagination.size,
        totalElements,
        totalPages: Math.ceil(totalElements / pagination.size),
        offset: (pagination.page - 1) * pagination.size,
        pageSize: data.length,
      },
    };
  }
}
