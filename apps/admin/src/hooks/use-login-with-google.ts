import { getApiErrorMessage } from '@/api/errors';
import firebaseService from '@/api/firebaseService';
import { useAuthStore } from '@/store/useAuthStore';
import type { UseFormReturn } from 'react-hook-form';
import { useNavigate } from 'react-router';

const useLoginWithGoogle = (form: UseFormReturn<{ email: string; password: string; [key: string]: any }>) => {
  const oAuthSignIn = useAuthStore((state) => state.oAuthLogin);
  const navigate = useNavigate();

  const loginWithGoogle = async () => {
    const googleLoginResponse = await firebaseService.loginWithGoogle();

    if (googleLoginResponse.success === false) {
      form.setError(...googleLoginResponse.error);
      return;
    }

    try {
      await oAuthSignIn({ provider: 'google', token: googleLoginResponse.data });
      navigate('/profile');
    } catch (error) {
      form.setError('root', { message: getApiErrorMessage(error, 'Failed to sign in with Google.') });
    }
  };

  return { loginWithGoogle };
};

export default useLoginWithGoogle;
