import { UnauthorizedException } from '@/exceptions';
import { firebaseProvider } from '@/firebase';
import { handleFirebaseInfraException } from '@/firebase/infraExceptions';
import { ERROR_CODES } from '@bac/contracts2/exceptions/codes';
import type { OauthProvidersEnum } from '@bac/contracts2/schemas/auth/oauthProvidersEnum';
import { FirebaseAuthError, type DecodedIdToken } from 'firebase-admin/auth';

/** Our provider names -> `firebase.sign_in_provider` in the decoded token. */
const firebaseSignInProviders = {
  google: 'google.com',
} as const satisfies Record<OauthProvidersEnum, string>;

export type OauthIdentity = {
  authId: string;
  email: string;
  isEmailVerified: boolean;
  username: string | null;
};

export class OAuthProvider {
  private readonly auth = firebaseProvider.getAuth();

  /** Verifies a Firebase ID token and returns who it belongs to. */
  verifyToken = async (token: string, provider: OauthProvidersEnum): Promise<OauthIdentity> => {
    const decoded = await this.decodeToken(token);

    // Anyone can create a Firebase email/password account with someone else's email. Without this
    // check, that token would log them into the existing account.
    const signInProvider = decoded.firebase.sign_in_provider;
    if (signInProvider !== firebaseSignInProviders[provider]) {
      throw this.invalidToken(`Expected a ${provider} token, got sign-in provider "${signInProvider}"`);
    }

    if (!decoded.email) throw this.invalidToken('Firebase token has no email');

    const name: unknown = decoded.name;

    return {
      authId: decoded.uid,
      email: decoded.email.toLowerCase(),
      isEmailVerified: decoded.email_verified === true,
      username: typeof name === 'string' && name.trim() ? name.trim().slice(0, 255) : null,
    };
  };

  private decodeToken = async (token: string): Promise<DecodedIdToken> => {
    try {
      // checkRevoked: without it Firebase never raises id-token-revoked or user-disabled.
      return await this.auth.verifyIdToken(token, true);
    } catch (error: unknown) {
      if (!(error instanceof FirebaseAuthError)) throw error;

      handleFirebaseInfraException(error);

      // hasCode() and not `error.code === AuthErrorCode.X`: error.code has an "auth/" prefix, AuthErrorCode doesn't.
      if (error.hasCode('user-disabled')) {
        throw new UnauthorizedException('User account has been disabled', {
          code: ERROR_CODES.AUTH.USER_DISABLED,
          cause: error,
        });
      }
      if (
        error.hasCode('id-token-expired') ||
        error.hasCode('id-token-revoked') ||
        error.hasCode('invalid-id-token') ||
        error.hasCode('user-not-found') ||
        error.hasCode('argument-error') // malformed token
      ) {
        throw this.invalidToken('Firebase rejected the token', error);
      }
      throw error;
    }
  };

  private invalidToken = (reason: string, cause?: unknown) =>
    new UnauthorizedException('Invalid token', {
      code: ERROR_CODES.AUTH.INVALID_TOKEN,
      internalLog: reason,
      cause,
    });
}

export const oauthProvider = new OAuthProvider();
