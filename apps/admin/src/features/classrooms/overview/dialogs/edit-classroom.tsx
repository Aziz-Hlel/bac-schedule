import React, { useEffect } from 'react';
import { Controller, useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { getApiErrorMessage } from '@/api/errors';
import type { ClassroomSummaryRes } from '@/api/generated';
import { updateClassroomMutation } from '@/api/generated/@tanstack/react-query.gen';
import { tagKey } from '@/api/query-keys';
import { useCurrentSchool } from '@/contexts/CurrentSchoolContext';
import { API_TAGS } from '@bac/contracts2/constants/api-tags';
import {
  updateClassroomReqSchema,
  type UpdateClassroomReq,
} from '@bac/contracts2/schemas/classroom/update-classroom.req';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';

interface EditClassroomProps {
  classroom: ClassroomSummaryRes;
  onClose: () => void;
}

export const EditClassroomDialog: React.FC<EditClassroomProps> = ({ classroom, onClose }) => {
  const { t } = useTranslation(['classrooms', 'common']);
  const schoolId = useCurrentSchool();
  const queryClient = useQueryClient();

  const form = useForm<UpdateClassroomReq>({
    resolver: zodResolver(updateClassroomReqSchema),
    defaultValues: {
      name: classroom.name,
    },
  });

  useEffect(() => {
    form.reset({
      name: classroom.name,
    });
  }, [classroom, form]);

  const { mutateAsync, isPending } = useMutation({
    ...updateClassroomMutation(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: tagKey(API_TAGS.CLASSROOMS) });
      toast.success(t('dialogs.edit.success'));
      onClose();
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, t('dialogs.edit.error')));
    },
  });

  const onSubmit: SubmitHandler<UpdateClassroomReq> = async (data) => {
    try {
      await mutateAsync({ path: { schoolId, id: classroom.id }, body: data });
    } catch {
      // Handled in onError
    }
  };

  return (
    <Dialog open={true} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className='sm:max-w-md'>
        <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6'>
          <DialogHeader>
            <DialogTitle>{t('dialogs.edit.title')}</DialogTitle>
            <DialogDescription>{t('dialogs.edit.description')}</DialogDescription>
          </DialogHeader>

          <FieldGroup>
            <Controller
              name='name'
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor='edit-classroom-name-input'>{t('dialogs.edit.nameLabel')}</FieldLabel>
                  <Input
                    {...field}
                    id='edit-classroom-name-input'
                    aria-invalid={fieldState.invalid}
                    placeholder={t('dialogs.edit.namePlaceholder')}
                    autoFocus
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />
          </FieldGroup>

          <DialogFooter className='flex flex-row items-center justify-end gap-2'>
            <DialogClose asChild>
              <Button type='button' variant='outline' onClick={onClose} disabled={isPending}>
                {t('common:actions.cancel')}
              </Button>
            </DialogClose>
            <Button type='submit' disabled={isPending} className='min-w-28 gap-2'>
              {isPending ? <Spinner className='h-4 w-4' /> : t('common:actions.save')}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditClassroomDialog;
