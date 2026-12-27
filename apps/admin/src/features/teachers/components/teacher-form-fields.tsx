import { Checkbox } from '@/components/ui/checkbox';
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldTitle,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { formatEnumLabel } from '@/utils/formatEnumLabel';
import { Gender, SubjectEnum } from '@bac/contracts2/enums/index';
import type { CreateTeacherReq } from '@bac/contracts2/schemas/teacher/create-teacher.req';
import { Controller, useWatch, type UseFormReturn } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

interface TeacherFormFieldsProps {
  form: UseFormReturn<CreateTeacherReq>;
  formId: string;
}

export const TeacherFormFields = ({ form, formId }: TeacherFormFieldsProps) => {
  const { t } = useTranslation('teachers');
  const isTeacher = useWatch({ control: form.control, name: 'isTeacher' });

  return (
    <FieldGroup>
      <div className='grid gap-4 sm:grid-cols-2'>
        <Controller
          name='firstName'
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={`${formId}-firstName`}>{t('form.firstName')}</FieldLabel>
              <Input
                {...field}
                id={`${formId}-firstName`}
                aria-invalid={fieldState.invalid}
                placeholder={t('form.firstName')}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name='lastName'
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={`${formId}-lastName`}>{t('form.lastName')}</FieldLabel>
              <Input
                {...field}
                id={`${formId}-lastName`}
                aria-invalid={fieldState.invalid}
                placeholder={t('form.lastName')}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </div>

      <Controller
        name='publicId'
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={`${formId}-publicId`}>{t('form.publicId')}</FieldLabel>
            <Input
              {...field}
              id={`${formId}-publicId`}
              aria-invalid={fieldState.invalid}
              placeholder={t('form.publicId')}
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Controller
        name='gender'
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={`${formId}-gender`}>{t('form.gender.label')}</FieldLabel>
            <Select value={field.value ?? ''} onValueChange={field.onChange}>
              <SelectTrigger id={`${formId}-gender`} aria-invalid={fieldState.invalid}>
                <SelectValue placeholder={t('form.gender.placeholder')} />
              </SelectTrigger>
              <SelectContent>
                {Object.values(Gender).map((gender) => (
                  <SelectItem key={gender} value={gender}>
                    {t(`form.gender.options.${gender}`)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Controller
        name='isTeacher'
        control={form.control}
        render={({ field, fieldState }) => (
          <FieldLabel htmlFor={`${formId}-isTeacher`}>
            <Field orientation='horizontal' data-invalid={fieldState.invalid}>
              <Checkbox
                id={`${formId}-isTeacher`}
                checked={field.value}
                onCheckedChange={(checked) => {
                  const next = checked === true;
                  field.onChange(next);
                  if (!next) form.setValue('subject', null);
                }}
              />
              <FieldContent>
                <FieldTitle>{t('form.isTeacher.title')}</FieldTitle>
                <FieldDescription>{t('form.isTeacher.description')}</FieldDescription>
              </FieldContent>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          </FieldLabel>
        )}
      />

      <Controller
        name='subject'
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid} data-disabled={!isTeacher}>
            <FieldLabel htmlFor={`${formId}-subject`}>{t('form.subject.label')}</FieldLabel>
            <Select value={field.value ?? ''} onValueChange={field.onChange} disabled={!isTeacher}>
              <SelectTrigger id={`${formId}-subject`} aria-invalid={fieldState.invalid}>
                <SelectValue placeholder={t('form.subject.placeholder')} />
              </SelectTrigger>
              <SelectContent>
                {Object.values(SubjectEnum).map((subject) => (
                  <SelectItem key={subject} value={subject}>
                    {formatEnumLabel(subject)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
    </FieldGroup>
  );
};
