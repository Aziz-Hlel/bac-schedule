import i18n from '@/i18n';
import z from 'zod';

export const singUpSchema = z
  .object({
    email: z
      .email({ error: () => i18n.t('common:validation.invalidEmail') })
      .trim()
      .max(255, { error: () => i18n.t('common:validation.emailTooLong', { max: 255 }) }),
    password: z
      .string({ error: () => i18n.t('common:validation.invalidPassword') })
      .trim()
      .min(8, { error: () => i18n.t('common:validation.passwordTooShort', { min: 8 }) })
      .max(50, { error: () => i18n.t('common:validation.passwordTooLong', { max: 50 }) }),
    confirmPassword: z.string().trim(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: () => i18n.t('common:validation.passwordsMismatch'),
    path: ['confirmPassword'],
  });

export type SignUpRequestSchema = z.infer<typeof singUpSchema>;
export type SignUpRequestDto = Omit<SignUpRequestSchema, 'confirmPassword'>;
