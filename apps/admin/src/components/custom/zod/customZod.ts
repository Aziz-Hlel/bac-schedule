import i18n from '@/i18n';
import z from 'zod';

export const optionalUrl = (props: { url: { message: string; max: number; min?: number } }) => {
  return z
    .union([
      z
        .string()
        .url({ error: () => props.url.message || i18n.t('common:validation.urlInvalidOrEmpty') })
        .min(props.url.min || 0, { error: () => i18n.t('common:validation.urlMinLength', { min: props.url.min }) })
        .max(props.url.max, { error: () => i18n.t('common:validation.urlMaxLength', { max: props.url.max }) })
        .trim(),
      z.literal(''),
      z.null(),
    ])
    .transform((val) => (val?.trim() === '' ? undefined : val));
};

export const optionalString = (props: { string: { message: string; max: number; min?: number } }) => {
  return z
    .union([
      z
        .string()
        .min(props.string.min || 0, {
          error: () => i18n.t('common:validation.minLengthOrEmpty', { min: props.string.min }),
        })
        .max(props.string.max, { error: () => i18n.t('common:validation.maxLength', { max: props.string.max }) })
        .trim(),
      z.literal(''),
      z.null(),
    ])
    .transform((val) => (val?.trim() === '' ? undefined : val));
};
