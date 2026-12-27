import notificationService from '@/api2/service/notificationService';
import type { Pageable } from '@bac/contracts/types/page/Pageable';
import { useQuery } from '@tanstack/react-query';
import { MODULE_NAME } from '../core/core';
import type { TableRowType } from '../core/types';
import useQueryParams from './use-query-params';

const blankPagination: Pageable = {
  size: 0,
  number: 0,
  totalElements: 0,
  totalPages: 0,
  offset: 0,
  pageSize: 0,
};

const useGetTableData = () => {
  const { queryParams } = useQueryParams();
  const adjustedQueryParams = {
    ...queryParams,
    page: queryParams.page,
  };

  const { data, isFetching } = useQuery({
    queryKey: [MODULE_NAME, { ...queryParams }],
    queryFn: async () => await notificationService.getPage(adjustedQueryParams),
    placeholderData: (previousData) => previousData,
  });

  const tableData: TableRowType[] = data?.content ?? [];
  const pagination = data?.pagination ?? blankPagination;

  return { tableData, pagination, isLoading: isFetching };
};

export default useGetTableData;
