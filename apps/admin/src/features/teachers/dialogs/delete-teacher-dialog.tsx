import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { buttonVariants } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import type { TeacherResponse } from '@bac/contracts/schemas/teacher/teacherResponse';
import { useDeleteTeacher } from '../hooks/use-delete-teacher';
import { getTeacherFullName } from '../utils/teacher-name';
import { useTranslation } from 'react-i18next';

interface DeleteTeacherDialogProps {
  teacher: TeacherResponse | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const DeleteTeacherDialog = ({ teacher, open, onOpenChange }: DeleteTeacherDialogProps) => {
  const { t } = useTranslation(['teachers', 'common']);
  const { deleteTeacher, isPending } = useDeleteTeacher({
    onSuccess: () => onOpenChange(false),
  });

  const handleConfirm = (e: React.MouseEvent) => {
    e.preventDefault();
    if (teacher) deleteTeacher(teacher.id);
  };

  return (
    // Stays open while the request runs; closes on success
    <AlertDialog open={open} onOpenChange={(next) => !isPending && onOpenChange(next)}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t('dialogs.delete.title')}</AlertDialogTitle>
          <AlertDialogDescription>
            {teacher
              ? t('dialogs.delete.description', { name: getTeacherFullName(teacher) })
              : t('dialogs.delete.descriptionFallback')}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>{t('common:actions.cancel')}</AlertDialogCancel>
          <AlertDialogAction
            className={buttonVariants({ variant: 'destructive' })}
            disabled={isPending}
            onClick={handleConfirm}
          >
            {isPending && <Spinner />}
            {isPending ? t('dialogs.delete.pending') : t('common:actions.delete')}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
