import type { ListTeachersData } from '@/api/generated';
import { listTeachersOptions } from '@/api/generated/@tanstack/react-query.gen';
import { useCurrentSchool } from '@/contexts/CurrentSchoolContext';
import { keepPreviousData, useQuery } from '@tanstack/react-query';

export type TeachersQueryParams = NonNullable<ListTeachersData['query']>;

const buildTeachersQuery = ({ search, ...params }: TeachersQueryParams): TeachersQueryParams => ({
  ...params,
  ...(search?.trim() ? { search: search.trim() } : {}),
});

export const useTeachers = (params: TeachersQueryParams) => {
  const schoolId = useCurrentSchool();

  return useQuery({
    ...listTeachersOptions({ path: { schoolId }, query: buildTeachersQuery(params) }),
    placeholderData: keepPreviousData,
    select: ({ data, pagination }) => ({ items: data, pagination }),
  });
};
