import {
  createUserWithEmailAndPassword,
  signInAnonymously,
  signInWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';

import { auth } from '../../firebase/firebase';
import { baseApi } from './base';
import { toApiError } from './errors';

type SignInData = {
  email: string;
  password: string;
};

type SignUpData = SignInData & {
  name: string;
};

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    signUp: builder.mutation<string, SignUpData>({
      async queryFn({ name, email, password }) {
        try {
          const userCred =
            await createUserWithEmailAndPassword(
              auth,
              email,
              password,
            );

          await updateProfile(userCred.user, {
            displayName: name,
          });

          return { data: userCred.user.uid };
        } catch (error) {
          return { error: toApiError(error) };
        }
      },
    }),

    signIn: builder.mutation<string, SignInData>({
      async queryFn({ email, password }) {
        try {
          const userCred = await signInWithEmailAndPassword(
            auth,
            email,
            password,
          );
          return { data: userCred.user.uid };
        } catch (error) {
          return { error: toApiError(error) };
        }
      },
    }),

    signInAsGuest: builder.mutation<string, void>({
      async queryFn() {
        try {
          const userCred = await signInAnonymously(auth);
          return { data: userCred.user.uid };
        } catch (error) {
          return { error: toApiError(error) };
        }
      },
    }),
  }),
});

export const {
  useSignUpMutation,
  useSignInMutation,
  useSignInAsGuestMutation,
} = authApi;
