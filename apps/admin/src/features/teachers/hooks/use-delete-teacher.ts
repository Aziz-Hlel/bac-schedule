import { getApiErrorMessage } from '@/Api/errors';
import teacherService from '@/Api/service/teacherService';
import { useCurrentSchool } from '@/contexts/CurrentSchoolContext';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { TEACHERS_QUERY_KEY } from './use-teachers';

interface UseDeleteTeacherOptions {
  onSuccess?: () => void;
}

export const useDeleteTeacher = ({ onSuccess }: UseDeleteTeacherOptions = {}) => {
  const { t } = useTranslation('teachers');
  const schoolId = useCurrentSchool();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: teacherService.delete,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: TEACHERS_QUERY_KEY });
      toast.success(t('dialogs.delete.success'));
      onSuccess?.();
    },
    onError: (err) => {
      toast.error(getApiErrorMessage(err, t('dialogs.delete.error')));
    },
  });

  const deleteTeacher = (id: string) => mutation.mutate({ schoolId, id });

  return {
    deleteTeacher,
    isPending: mutation.isPending,
  };
};
