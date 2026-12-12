import React from 'react';
import { Controller, useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import classroomService from '@/Api/service/classroomService';
import { useCurrentSchool } from '@/contexts/CurrentSchoolContext';
import { createClassRequestSchema, type CreateClassRequest } from '@bac/contracts/schemas/class/createClassRequest';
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

  const form = useForm<CreateClassRequest>({
    resolver: zodResolver(createClassRequestSchema),
    defaultValues: {
      name: '',
    },
  });

  const { mutateAsync, isPending } = useMutation({
    mutationFn: (data: CreateClassRequest) =>
      classroomService.create({
        schoolId,
        data,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['classrooms'],
      });
      toast.success(t('dialogs.add.success'));
      form.reset();
      onClose();
    },
    onError: (error: any) => {
      toast.error(error?.message || t('dialogs.add.error'));
    },
  });

  const onSubmit: SubmitHandler<CreateClassRequest> = async (data) => {
    try {
      await mutateAsync(data);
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
