import { ApiError } from './ApiError';

export const getApiErrorMessage = (error: unknown, fallback: string): string => {
  if (error instanceof ApiError && error.message) return error.message;
  if (error instanceof Error && error.message) return error.message;
  return fallback;
};
