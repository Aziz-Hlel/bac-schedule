import { firebaseAuth } from '@/config/firebase';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';

export type FirebaseError = {
  success: false;
  error: ['email' | 'password' | 'root', { message: string }];
};

type FirebaseSuccess<T> = {
  success: true;
  data: T;
};

export type FirebaseResponse<T> = FirebaseSuccess<T> | FirebaseError;

const mapFirebaseOAuthError = (code: string): FirebaseError => {
  switch (code) {
    case 'auth/popup-closed-by-user':
      return {
        success: false,
        error: ['root', { message: 'Popup closed by user.' }],
      };

    case 'auth/popup-blocked':
      return {
        success: false,
        error: ['root', { message: 'Popup blocked by browser.' }],
      };

    case 'auth/cancelled-popup-request':
      return {
        success: false,
        error: ['root', { message: 'Popup request cancelled.' }],
      };
    case 'auth/user-disabled':
      return {
        success: false,
        error: ['root', { message: 'User account is disabled.' }],
      };

    case 'auth/account-exists-with-different-credential':
      return {
        success: false,
        error: ['root', { message: 'Account exists with different credential.' }],
      };

    default:
      return { success: false, error: ['root', { message: 'OAuth failed.' }] };
  }
};

/** Only used for the Google popup: the server checks the ID token and handles the session. */
const firebaseService = {
  loginWithGoogle: async (): Promise<FirebaseResponse<string>> => {
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });

      const result = await signInWithPopup(firebaseAuth, provider);
      const idToken = await result.user.getIdToken();

      return { success: true, data: idToken };
    } catch (err: unknown) {
      console.log(err);
      if (typeof err === 'object' && err !== null && 'code' in err) {
        return mapFirebaseOAuthError(err.code as string);
      }

      return {
        success: false,
        error: ['root', { message: 'Unexpected error occurred during OAuth.' }],
      };
    }
  },
};

export default firebaseService;
