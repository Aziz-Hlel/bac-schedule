import { getApiErrorMessage } from '@/api/errors';
import { deleteTeacherMutation } from '@/api/generated/@tanstack/react-query.gen';
import { tagKey } from '@/api/query-keys';
import { useCurrentSchool } from '@/contexts/CurrentSchoolContext';
import { API_TAGS } from '@bac/contracts2/constants/api-tags';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

interface UseDeleteTeacherOptions {
  onSuccess?: () => void;
}

export const useDeleteTeacher = ({ onSuccess }: UseDeleteTeacherOptions = {}) => {
  const { t } = useTranslation('teachers');
  const schoolId = useCurrentSchool();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    ...deleteTeacherMutation(),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: tagKey(API_TAGS.TEACHERS) });
      toast.success(t('dialogs.delete.success'));
      onSuccess?.();
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, t('dialogs.delete.error')));
    },
  });

  const deleteTeacher = (id: string) => mutation.mutate({ path: { schoolId, id } });

  return {
    deleteTeacher,
    isPending: mutation.isPending,
  };
};
