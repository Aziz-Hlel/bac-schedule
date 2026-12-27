import React from 'react';
import { Controller, useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { getApiErrorMessage } from '@/api/errors';
import { createClassroomMutation } from '@/api/generated/@tanstack/react-query.gen';
import { tagKey } from '@/api/query-keys';
import { useCurrentSchool } from '@/contexts/CurrentSchoolContext';
import { API_TAGS } from '@bac/contracts2/constants/api-tags';
import {
  createClassroomReqSchema,
  type CreateClassroomReq,
} from '@bac/contracts2/schemas/classroom/create-classroom.req';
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

interface AddClassroomProps {
  onClose: () => void;
}

export const AddClassroomDialog: React.FC<AddClassroomProps> = ({ onClose }) => {
  const { t } = useTranslation(['classrooms', 'common']);
  const schoolId = useCurrentSchool();
  const queryClient = useQueryClient();

  const form = useForm<CreateClassroomReq>({
    resolver: zodResolver(createClassroomReqSchema),
    defaultValues: {
      name: '',
    },
  });

  const { mutateAsync, isPending } = useMutation({
    ...createClassroomMutation(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: tagKey(API_TAGS.CLASSROOMS) });
      toast.success(t('dialogs.add.success'));
      form.reset();
      onClose();
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, t('dialogs.add.error')));
    },
  });

  const onSubmit: SubmitHandler<CreateClassroomReq> = async (data) => {
    try {
      await mutateAsync({ path: { schoolId }, body: data });
    } catch {
      // Handled in onError
    }
  };

  return (
    <Dialog open={true} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className='sm:max-w-md'>
        <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6'>
          <DialogHeader>
            <DialogTitle>{t('dialogs.add.title')}</DialogTitle>
            <DialogDescription>{t('dialogs.add.description')}</DialogDescription>
          </DialogHeader>

          <FieldGroup>
            <Controller
              name='name'
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor='classroom-name-input'>{t('dialogs.add.nameLabel')}</FieldLabel>
                  <Input
                    {...field}
                    id='classroom-name-input'
                    aria-invalid={fieldState.invalid}
                    placeholder={t('dialogs.add.namePlaceholder')}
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
              {isPending ? <Spinner className='h-4 w-4' /> : t('dialogs.add.submit')}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddClassroomDialog;
