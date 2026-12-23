import { InternalServerErrorException, ServiceUnavailableException } from '@/exceptions';
import type { FirebaseAuthError } from 'firebase-admin/auth';

/** Throws when Firebase itself is the problem (config, network, quota). Does nothing for bad-token errors. */
export const handleFirebaseInfraException = (error: FirebaseAuthError) => {
  if (
    error.hasCode('network-timeout') ||
    error.hasCode('network-error') ||
    error.hasCode('service-unavailable') ||
    error.hasCode('internal-error')
  )
    throw new ServiceUnavailableException('Service unavailable', {
      cause: error,
      internalLog: 'Firebase service is temporarily unavailable',
    });

  if (
    error.hasCode('project-not-found') ||
    error.hasCode('insufficient-permission') ||
    error.hasCode('invalid-credential') ||
    error.hasCode('quota-exceeded')
  )
    throw new InternalServerErrorException('Internal server error', {
      cause: error,
      internalLog: 'Firebase rejected the request, check the Firebase configuration and quota',
    });
};
