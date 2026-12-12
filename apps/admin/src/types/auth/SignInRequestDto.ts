import i18n from '@/i18n';
import z from 'zod';

export const singInSchema = z.object({
  email: z
    .email({ error: () => i18n.t('common:validation.invalidEmail') })
    .trim()
    .toLowerCase()
    .max(255, { error: () => i18n.t('common:validation.emailTooLong', { max: 255 }) }),
  password: z
    .string({ error: () => i18n.t('common:validation.invalidPassword') })
    .trim()
    .min(8, { error: () => i18n.t('common:validation.passwordTooShort', { min: 8 }) }),
});

export type SignInRequestDto = z.infer<typeof singInSchema>;

export const firebaseSignInSchema = z.object({
  token: z.string({ message: 'Invalid idToken' }).trim().max(255, { message: 'Email is too long, max 255 characters' }),
});

export type FirebaseSignInRequestDto = z.infer<typeof firebaseSignInSchema>;
