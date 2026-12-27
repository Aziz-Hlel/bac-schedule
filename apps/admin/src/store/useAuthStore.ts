import { refreshAccessToken, setOnUnauthorized } from '@/api/client';
import {
  getMe,
  login,
  logout,
  oauthLogin,
  register,
  type LoginInput,
  type MeRes,
  type OauthReq,
  type RegisterInput,
} from '@/api/generated';
import { tokenManager } from '@/api/token-manager';
import queryClient from '@/config/react-query';
import { create } from 'zustand';

type AuthStatus = 'idle' | 'loading' | 'authenticated' | 'unauthenticated';

type AuthStore = {
  status: AuthStatus;
  currentUser: MeRes | null;
  /** The school of the logged-in admin. A super admin has none. */
  currentSchool: string | null;
  bootstrap: () => Promise<void>;
  /** These throw the server's error when they fail, see `getApiErrorMessage`. */
  login: (credentials: LoginInput) => Promise<void>;
  register: (credentials: RegisterInput) => Promise<void>;
  oAuthLogin: (payload: OauthReq) => Promise<void>;
  logout: () => Promise<void>;
};

export const useAuthStore = create<AuthStore>((set) => {
  const endSession = () => {
    tokenManager.clearAccessToken();
    // The cache belongs to the user who is leaving.
    queryClient.clear();
    set({ status: 'unauthenticated', currentUser: null, currentSchool: null });
  };

  const startSession = async (getAccessToken: () => Promise<string | null>) => {
    set({ status: 'loading' });

    try {
      const accessToken = await getAccessToken();
      if (!accessToken) return endSession();

      tokenManager.setAccessToken(accessToken);

      const { data } = await getMe({ throwOnError: true });
      const me = data.data;

      set({ status: 'authenticated', currentUser: me, currentSchool: me.school?.id ?? null });
    } catch (error) {
      endSession();
      throw error;
    }
  };

  setOnUnauthorized(endSession);

  return {
    status: 'idle',
    currentUser: null,
    currentSchool: null,

    bootstrap: async () => {
      try {
        await startSession(refreshAccessToken);
      } catch (error) {
        console.error('Failed to restore the session', error);
      }
    },

    login: (credentials) =>
      startSession(async () => {
        const { data } = await login({ body: credentials, throwOnError: true });
        return data.data.accessToken;
      }),

    register: (credentials) =>
      startSession(async () => {
        const { data } = await register({ body: credentials, throwOnError: true });
        return data.data.accessToken;
      }),

    oAuthLogin: (payload) =>
      startSession(async () => {
        const { data } = await oauthLogin({ body: payload, throwOnError: true });
        return data.data.accessToken;
      }),

    logout: async () => {
      await logout();
      endSession();
    },
  };
});
