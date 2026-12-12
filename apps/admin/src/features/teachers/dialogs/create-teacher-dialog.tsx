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
import { TeacherFormFields } from '../components/teacher-form-fields';
import { useCreateTeacher } from '../hooks/use-create-teacher';
import { useTranslation } from 'react-i18next';

interface CreateTeacherDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const CreateTeacherDialog = ({ open, onOpenChange }: CreateTeacherDialogProps) => {
  const { t } = useTranslation(['teachers', 'common']);
  const { form, onSubmit, isPending } = useCreateTeacher({
    open,
    onSuccess: () => onOpenChange(false),
  });

  const formId = 'create-teacher-form';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='sm:max-w-lg'>
        <DialogHeader>
          <DialogTitle>{t('dialogs.create.title')}</DialogTitle>
          <DialogDescription>{t('dialogs.create.description')}</DialogDescription>
        </DialogHeader>

        <form id={formId} onSubmit={form.handleSubmit(onSubmit)} className='space-y-6'>
          <TeacherFormFields form={form} formId={formId} />

          <DialogFooter>
            <Button type='button' variant='outline' onClick={() => onOpenChange(false)} disabled={isPending}>
              {t('common:actions.cancel')}
            </Button>
            <Button type='submit' disabled={isPending}>
              {isPending && <Spinner />}
              {isPending ? t('dialogs.create.pending') : t('dialogs.create.submit')}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
