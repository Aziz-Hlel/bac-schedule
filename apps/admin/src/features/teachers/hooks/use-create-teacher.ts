import { getApiErrorMessage } from '@/api/errors';
import { createTeacherMutation } from '@/api/generated/@tanstack/react-query.gen';
import { tagKey } from '@/api/query-keys';
import { useCurrentSchool } from '@/contexts/CurrentSchoolContext';
import { API_TAGS } from '@bac/contracts2/constants/api-tags';
import { createTeacherReqSchema, type CreateTeacherReq } from '@bac/contracts2/schemas/teacher/create-teacher.req';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

const DEFAULT_VALUES: CreateTeacherReq = {
  publicId: '',
  firstName: '',
  lastName: '',
  gender: null,
  isTeacher: true,
  subject: null,
};

interface UseCreateTeacherOptions {
  open: boolean;
  onSuccess?: () => void;
}

export const useCreateTeacher = ({ open, onSuccess }: UseCreateTeacherOptions) => {
  const { t } = useTranslation('teachers');
  const schoolId = useCurrentSchool();
  const queryClient = useQueryClient();

  const form = useForm<CreateTeacherReq>({
    resolver: zodResolver(createTeacherReqSchema),
    defaultValues: DEFAULT_VALUES,
  });

  useEffect(() => {
    if (open) {
      form.reset(DEFAULT_VALUES);
    }
  }, [open, form]);

  const mutation = useMutation({
    ...createTeacherMutation(),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: tagKey(API_TAGS.TEACHERS) });
      toast.success(t('dialogs.create.success'));
      onSuccess?.();
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, t('dialogs.create.error')));
    },
  });

  const onSubmit = (values: CreateTeacherReq) => mutation.mutate({ path: { schoolId }, body: values });

  return {
    form,
    onSubmit,
    isPending: mutation.isPending,
  };
};
