import ENV from '@/config/env.variables';
import { refreshTokens } from './generated';
import { client } from './generated/client.gen';
import { tokenManager } from './token-manager';

const AUTH_BYPASS_PATHS = ['/auth/refresh', '/auth/login', '/auth/oauth', '/auth/register'];
const REFRESH_LOCK_NAME = 'auth-refresh';

let initialized = false;
let refreshPromise: Promise<string | null> | null = null;
let onUnauthorizedHandler: (() => void) | null = null;

/** Called when the session is over (the refresh token was rejected), to sign the user out of the app. */
export const setOnUnauthorized = (handler: (() => void) | null) => {
  onUnauthorizedHandler = handler;
};

const requestNewAccessToken = async (): Promise<string | null> => {
  const { data, response } = await refreshTokens();

  if (data) {
    tokenManager.setAccessToken(data.data.accessToken);
    return data.data.accessToken;
  }

  // Any other failure (server down, too many requests) doesn't mean the session is over.
  if (response?.status === 401) onUnauthorizedHandler?.();
  return null;
};

/**
 * A refresh token works only once: if two tabs send the same one, the server treats it as stolen
 * and ends every session. The lock is shared by all the tabs, so the second one waits for the new cookie.
 */
const withRefreshLock = async <T>(callback: () => Promise<T>): Promise<T> => {
  // Only available on https and localhost.
  if (!navigator.locks) return callback();
  return navigator.locks.request(REFRESH_LOCK_NAME, callback);
};

/**
 * Calls `/auth/refresh` using the httpOnly refresh cookie. Concurrent calls share a single request.
 * Returns null when it fails, and signs the user out if the session is over.
 */
export const refreshAccessToken = (): Promise<string | null> => {
  refreshPromise ??= withRefreshLock(requestNewAccessToken).finally(() => {
    refreshPromise = null;
  });

  return refreshPromise;
};

const isAuthRequest = (request: Request): boolean => {
  const { pathname } = new URL(request.url);
  return AUTH_BYPASS_PATHS.some((path) => pathname.endsWith(path));
};

export const initApiClient = () => {
  if (initialized) return;
  initialized = true;

  client.setConfig({
    baseUrl: ENV.SERVER_URL,
    credentials: 'include',
  });

  client.interceptors.request.use((request) => {
    const token = tokenManager.getAccessToken();
    if (token) request.headers.set('Authorization', `Bearer ${token}`);
    return request;
  });

  client.interceptors.response.use(async (response, request, options) => {
    if (response.status !== 401 || isAuthRequest(request)) return response;

    // Another request may have refreshed the token while this one was on its way.
    const currentToken = tokenManager.getAccessToken();
    const isTokenOutdated = currentToken && request.headers.get('Authorization') !== `Bearer ${currentToken}`;

    const newToken = isTokenOutdated ? currentToken : await refreshAccessToken();
    if (!newToken) return response;

    const headers = new Headers(request.headers);
    headers.set('Authorization', `Bearer ${newToken}`);

    // Plain fetch, so a second 401 is returned as is instead of being retried again.
    return fetch(request.url, {
      method: request.method,
      headers,
      // The body of `request` was already consumed by the first try.
      body: options.serializedBody as BodyInit | null | undefined,
      credentials: 'include',
      signal: request.signal,
    });
  });
};
