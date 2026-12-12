import teacherService from '@/Api/service/teacherService';
import { useCurrentSchool } from '@/contexts/CurrentSchoolContext';
import type { TeacherQueryParamsTypes } from '@bac/contracts/schemas/teacher/queryParams';
import { keepPreviousData, useQuery } from '@tanstack/react-query';

export const TEACHERS_QUERY_KEY = ['teachers'] as const;

export type TeachersQueryParams = TeacherQueryParamsTypes['Query'];

const buildTeachersQuery = (params: TeachersQueryParams) => ({
  page: params.page,
  size: params.size,
  sortBy: params.sortBy,
  order: params.order,
  ...(params.search?.trim() ? { search: params.search.trim() } : {}),
});

export const useTeachers = (params: TeachersQueryParams) => {
  const schoolId = useCurrentSchool();

  return useQuery({
    queryKey: [...TEACHERS_QUERY_KEY, schoolId, params],
    queryFn: () => teacherService.getPage({ schoolId, searchParams: buildTeachersQuery(params) }),
    placeholderData: keepPreviousData,
    select: ({ data, pagination }) => ({ items: data, pagination }),
  });
};
