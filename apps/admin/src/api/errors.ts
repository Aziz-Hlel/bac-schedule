/**
 * Message to show for a failed request. The generated client throws the server's
 * JSON error body (`{ message, ... }`), not an `Error`, so handle both.
 */
export const getApiErrorMessage = (error: unknown, fallback: string): string => {
  if (error && typeof error === 'object' && 'message' in error) {
    const { message } = error as { message: unknown };
    if (typeof message === 'string' && message.trim()) return message;
  }
  return fallback;
};
