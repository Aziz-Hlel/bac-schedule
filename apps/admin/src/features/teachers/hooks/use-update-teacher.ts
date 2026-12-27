import { getApiErrorMessage } from '@/api/errors';
import type { TeacherRes } from '@/api/generated';
import { updateTeacherMutation } from '@/api/generated/@tanstack/react-query.gen';
import { tagKey } from '@/api/query-keys';
import { useCurrentSchool } from '@/contexts/CurrentSchoolContext';
import { API_TAGS } from '@bac/contracts2/constants/api-tags';
import { updateTeacherReqSchema, type UpdateTeacherReq } from '@bac/contracts2/schemas/teacher/update-teacher.req';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

const toDefaultValues = (teacher: TeacherRes): UpdateTeacherReq => ({
  publicId: teacher.publicId,
  firstName: teacher.firstName,
  lastName: teacher.lastName,
  gender: teacher.gender,
  isTeacher: teacher.isTeacher,
  subject: teacher.subject,
});

interface UseUpdateTeacherOptions {
  teacher: TeacherRes;
  onSuccess?: () => void;
}

export const useUpdateTeacher = ({ teacher, onSuccess }: UseUpdateTeacherOptions) => {
  const { t } = useTranslation('teachers');
  const schoolId = useCurrentSchool();
  const queryClient = useQueryClient();

  const form = useForm<UpdateTeacherReq>({
    resolver: zodResolver(updateTeacherReqSchema),
    defaultValues: toDefaultValues(teacher),
  });

  const mutation = useMutation({
    ...updateTeacherMutation(),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: tagKey(API_TAGS.TEACHERS) });
      toast.success(t('dialogs.update.success'));
      onSuccess?.();
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, t('dialogs.update.error')));
    },
  });

  const onSubmit = (values: UpdateTeacherReq) => mutation.mutate({ path: { schoolId, id: teacher.id }, body: values });

  return {
    form,
    onSubmit,
    isPending: mutation.isPending,
  };
};
