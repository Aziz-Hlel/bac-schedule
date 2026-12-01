import { BaseQueryParams } from '@bac/contracts/schemas/helper/queryParams';
import { Page2 } from '@bac/contracts/types/page/Page';

export class PageMapper {
  static toPage<T>(params: { data: T[]; totalElements: number; pagination: BaseQueryParams }): Page2<T> {
    const { data, totalElements, pagination } = params;
    const totalPages = Math.ceil(totalElements / pagination.size);
    const offset = (pagination.page - 1) * pagination.size;
    const pageSize = data.length;
    return {
      data,
      pagination: {
        number: pagination.page,
        size: pagination.size,
        totalElements,
        totalPages,
        offset,
        pageSize,
      },
    };
  }
}
