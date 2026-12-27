import { getApiErrorMessage } from '@/api/errors';
import type { TeacherRes } from '@/api/generated';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Spinner } from '@/components/ui/spinner';
import { useTranslation } from 'react-i18next';
import { TeacherFormFields } from '../components/teacher-form-fields';
import { useTeacher } from '../hooks/use-teacher';
import { useUpdateTeacher } from '../hooks/use-update-teacher';

interface UpdateTeacherDialogProps {
  teacherId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const UpdateTeacherDialog = ({ teacherId, open, onOpenChange }: UpdateTeacherDialogProps) => {
  const { t } = useTranslation(['teachers', 'common']);
  const { data: teacher, isLoading, error, refetch } = useTeacher(teacherId);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='sm:max-w-lg'>
        <DialogHeader>
          <DialogTitle>{t('dialogs.update.title')}</DialogTitle>
          <DialogDescription>{t('dialogs.update.description')}</DialogDescription>
        </DialogHeader>

        {teacher ? (
          <UpdateTeacherForm teacher={teacher} onClose={() => onOpenChange(false)} />
        ) : (
          <div className='flex h-40 flex-col items-center justify-center gap-2'>
            {isLoading ? (
              <Spinner />
            ) : (
              <>
                <p className='text-destructive text-sm'>{getApiErrorMessage(error, t('common:states.loadFailed'))}</p>
                <Button variant='outline' size='sm' onClick={() => refetch()}>
                  {t('common:states.retry')}
                </Button>
              </>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

interface UpdateTeacherFormProps {
  teacher: TeacherRes;
  onClose: () => void;
}

const UpdateTeacherForm = ({ teacher, onClose }: UpdateTeacherFormProps) => {
  const { t } = useTranslation(['teachers', 'common']);
  const { form, onSubmit, isPending } = useUpdateTeacher({ teacher, onSuccess: onClose });

  const formId = 'update-teacher-form';

  return (
    <form id={formId} onSubmit={form.handleSubmit(onSubmit)} className='space-y-6'>
      <TeacherFormFields form={form} formId={formId} />

      <DialogFooter>
        <Button type='button' variant='outline' onClick={onClose} disabled={isPending}>
          {t('common:actions.cancel')}
        </Button>
        <Button type='submit' disabled={isPending}>
          {isPending && <Spinner />}
          {isPending ? t('dialogs.update.pending') : t('common:actions.save')}
        </Button>
      </DialogFooter>
    </form>
  );
};
