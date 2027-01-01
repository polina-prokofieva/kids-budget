import { auth, db } from '@fb/firebase';
import type { OnboardingValues } from '@pages/inside/onboarding/_types/form';
import type { UserDoc } from '@t/users';
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';

import { baseApi } from './base';
import { toApiError } from './errors';

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUserDoc: builder.query<UserDoc | null, string>({
      async queryFn(uid) {
        try {
          const snap = await getDoc(doc(db, 'users', uid));

          if (!snap.exists()) {
            return { data: null };
          }

          const data = snap.data();

          return {
            data: {
              ...data,
              createdAt:
                data.createdAt?.toDate().toISOString() ??
                null,
              updatedAt:
                data.updatedAt?.toDate().toISOString() ??
                null,
            } as UserDoc,
          };
        } catch (error) {
          return { error: toApiError(error) };
        }
      },
    }),

    setUserDoc: builder.mutation<
      OnboardingValues,
      OnboardingValues
    >({
      async queryFn(values: OnboardingValues) {
        try {
          const user = auth.currentUser;

          if (!user)
            return {
              error: {
                message: 'No authenticated user',
              },
            };

          const ref = doc(db, 'users', user.uid);

          await setDoc(
            ref,
            {
              ...values,
              startingBalance: values.totalAmount,
              onboardingCompleted: true,
              updatedAt: serverTimestamp(),
              createdAt: serverTimestamp(),
            },
            { merge: true },
          );

          return { data: values };
        } catch (error) {
          return { error: toApiError(error) };
        }
      },
      async onQueryStarted(
        values,
        { dispatch, queryFulfilled },
      ) {
        try {
          await queryFulfilled;
        } catch {
          // The form shows the error from the mutation result
          return;
        }

        const uid = auth.currentUser?.uid;
        if (!uid) return;

        const now = new Date().toISOString();

        dispatch(
          userApi.util.upsertQueryData('getUserDoc', uid, {
            ...values,
            startingBalance: values.totalAmount,
            onboardingCompleted: true,
            createdAt: now,
            updatedAt: now,
          }),
        );
      },
    }),
  }),
});

export const { useGetUserDocQuery, useSetUserDocMutation } =
  userApi;
