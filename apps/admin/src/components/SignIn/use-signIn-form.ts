import { getApiErrorMessage } from '@/api/errors';
import { useAuthStore } from '@/store/useAuthStore';
import { type SignInRequestDto, singInSchema } from '@/types/auth/SignInRequestDto';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';

const useSignInForm = () => {
  const form = useForm<SignInRequestDto>({
    resolver: zodResolver(singInSchema),
  });

  const signIn = useAuthStore((state) => state.login);

  const navigate = useNavigate();

  const onSubmit = async ({ email, password }: SignInRequestDto) => {
    try {
      await signIn({ email, password });
      navigate('/profile');
    } catch (error) {
      form.setError('root', { message: getApiErrorMessage(error, 'Failed to sign in.') });
    }
  };

  return {
    form,
    onSubmit,
  };
};

export default useSignInForm;
