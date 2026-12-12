import { getApiErrorMessage } from '@/Api/errors';
import teacherService from '@/Api/service/teacherService';
import { useCurrentSchool } from '@/contexts/CurrentSchoolContext';
import type { TeacherResponse } from '@bac/contracts/schemas/teacher/teacherResponse';
import {
  updateTeacherRequestSchema,
  type UpdateTeacherRequest,
} from '@bac/contracts/schemas/teacher/updateTeacherRequest';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { TEACHERS_QUERY_KEY } from './use-teachers';

export type UpdateTeacherFormValues = UpdateTeacherRequest;

const toDefaultValues = (teacher: TeacherResponse): UpdateTeacherFormValues => {
  const base = {
    publicId: teacher.publicId,
    firstName: teacher.firstName,
    lastName: teacher.lastName,
  };

  return teacher.isTeacher && teacher.subject
    ? { ...base, isTeacher: true, subject: teacher.subject }
    : { ...base, isTeacher: false, subject: null };
};

interface UseUpdateTeacherOptions {
  teacher: TeacherResponse;
  open: boolean;
  onSuccess?: () => void;
}

export const useUpdateTeacher = ({ teacher, open, onSuccess }: UseUpdateTeacherOptions) => {
  const { t } = useTranslation('teachers');
  const schoolId = useCurrentSchool();
  const queryClient = useQueryClient();

  const form = useForm<UpdateTeacherFormValues>({
    resolver: zodResolver(updateTeacherRequestSchema),
    defaultValues: toDefaultValues(teacher),
  });

  useEffect(() => {
    if (open) {
      form.reset(toDefaultValues(teacher));
    }
  }, [open, teacher, form]);

  const mutation = useMutation({
    mutationFn: teacherService.update,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: TEACHERS_QUERY_KEY });
      toast.success(t('dialogs.update.success'));
      onSuccess?.();
    },
    onError: (err) => {
      toast.error(getApiErrorMessage(err, t('dialogs.update.error')));
    },
  });

  const onSubmit = (values: UpdateTeacherFormValues) => mutation.mutate({ schoolId, id: teacher.id, data: values });

  return {
    form,
    onSubmit,
    isPending: mutation.isPending,
  };
};
