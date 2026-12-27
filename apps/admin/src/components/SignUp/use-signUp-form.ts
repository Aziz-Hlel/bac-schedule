import { getApiErrorMessage } from '@/api/errors';
import { useAuthStore } from '@/store/useAuthStore';
import { singUpSchema, type SignUpRequestSchema } from '@/types/auth/SignUpRequestDto';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';

const useSignUpForm = () => {
  const form = useForm<SignUpRequestSchema>({
    resolver: zodResolver(singUpSchema),
  });
  const signUp = useAuthStore((state) => state.register);

  const navigate = useNavigate();
  const onSubmit = async ({ email, password }: SignUpRequestSchema) => {
    try {
      await signUp({ email, password });
      navigate('/profile');
    } catch (error) {
      form.setError('root', { message: getApiErrorMessage(error, 'Failed to create your account.') });
    }
  };

  return {
    form,
    onSubmit,
  };
};

export default useSignUpForm;
