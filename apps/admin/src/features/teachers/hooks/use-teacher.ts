import { getTeacherByIdOptions } from '@/api/generated/@tanstack/react-query.gen';
import { useCurrentSchool } from '@/contexts/CurrentSchoolContext';
import { useQuery } from '@tanstack/react-query';

export const useTeacher = (id: string) => {
  const schoolId = useCurrentSchool();

  return useQuery({
    ...getTeacherByIdOptions({ path: { schoolId, id } }),
    // Not cached, so the edit form never starts from old values
    gcTime: 0,
    select: ({ data }) => data,
  });
};
