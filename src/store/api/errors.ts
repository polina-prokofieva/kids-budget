import { FirebaseError } from 'firebase/app';

export type ApiError = {
  message: string;
  code?: string;
};

const MESSAGES: Record<string, string> = {
  'auth/email-already-in-use':
    'This email is already registered',
  'auth/invalid-credential': 'Incorrect email or password',
  'auth/invalid-email': 'Email is not valid',
  'auth/network-request-failed':
    'No connection. Check your internet and try again',
  'auth/too-many-requests':
    'Too many attempts. Try again later',
  'auth/weak-password':
    'Password must be at least 6 characters',
  'not-found': 'This record no longer exists',
  'permission-denied': 'You have no access to this data',
  unavailable:
    'No connection. Check your internet and try again',
};

export const toApiError = (error: unknown): ApiError => {
  if (error instanceof FirebaseError) {
    return {
      message: MESSAGES[error.code] ?? error.message,
      code: error.code,
    };
  }

  return {
    message:
      error instanceof Error
        ? error.message
        : 'Unknown error',
  };
};
