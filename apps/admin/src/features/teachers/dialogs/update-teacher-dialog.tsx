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
import type { TeacherResponse } from '@bac/contracts/schemas/teacher/teacherResponse';
import { TeacherFormFields } from '../components/teacher-form-fields';
import { useUpdateTeacher } from '../hooks/use-update-teacher';
import { useTranslation } from 'react-i18next';

interface UpdateTeacherDialogProps {
  teacher: TeacherResponse;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const UpdateTeacherDialog = ({ teacher, open, onOpenChange }: UpdateTeacherDialogProps) => {
  const { t } = useTranslation(['teachers', 'common']);
  const { form, onSubmit, isPending } = useUpdateTeacher({
    teacher,
    open,
    onSuccess: () => onOpenChange(false),
  });

  const formId = 'update-teacher-form';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='sm:max-w-lg'>
        <DialogHeader>
          <DialogTitle>{t('dialogs.update.title')}</DialogTitle>
          <DialogDescription>{t('dialogs.update.description')}</DialogDescription>
        </DialogHeader>

        <form id={formId} onSubmit={form.handleSubmit(onSubmit)} className='space-y-6'>
          <TeacherFormFields form={form} formId={formId} />

          <DialogFooter>
            <Button type='button' variant='outline' onClick={() => onOpenChange(false)} disabled={isPending}>
              {t('common:actions.cancel')}
            </Button>
            <Button type='submit' disabled={isPending}>
              {isPending && <Spinner />}
              {isPending ? t('dialogs.update.pending') : t('common:actions.save')}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
