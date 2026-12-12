import { getApiErrorMessage } from '@/Api/errors';
import teacherService from '@/Api/service/teacherService';
import { useCurrentSchool } from '@/contexts/CurrentSchoolContext';
import {
  createTeacherRequestSchema,
  type CreateTeacherRequest,
} from '@bac/contracts/schemas/teacher/createTeacherRequest';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { TEACHERS_QUERY_KEY } from './use-teachers';

export type CreateTeacherFormValues = CreateTeacherRequest;

const DEFAULT_VALUES = {
  publicId: '',
  firstName: '',
  lastName: '',
  isTeacher: true as const,
  subject: undefined,
};

interface UseCreateTeacherOptions {
  open: boolean;
  onSuccess?: () => void;
}

export const useCreateTeacher = ({ open, onSuccess }: UseCreateTeacherOptions) => {
  const { t } = useTranslation('teachers');
  const schoolId = useCurrentSchool();
  const queryClient = useQueryClient();

  const form = useForm<CreateTeacherFormValues>({
    resolver: zodResolver(createTeacherRequestSchema),
    defaultValues: DEFAULT_VALUES,
  });

  useEffect(() => {
    if (open) {
      form.reset(DEFAULT_VALUES);
    }
  }, [open, form]);

  const mutation = useMutation({
    mutationFn: teacherService.create,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: TEACHERS_QUERY_KEY });
      toast.success(t('dialogs.create.success'));
      onSuccess?.();
    },
    onError: (err) => {
      toast.error(getApiErrorMessage(err, t('dialogs.create.error')));
    },
  });

  const onSubmit = (values: CreateTeacherFormValues) => mutation.mutate({ schoolId, data: values });

  return {
    form,
    onSubmit,
    isPending: mutation.isPending,
  };
};
