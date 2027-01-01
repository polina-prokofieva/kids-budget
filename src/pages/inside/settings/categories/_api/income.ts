import { db } from '@fb/firebase';
import { baseApi } from '@store/api/base';
import { toApiError } from '@store/api/errors';
import { TAGS } from '@store/tags';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';

import type { Category } from '../_types/categories';
import type { CategoryFormValues } from '../_types/form';

export const incomeCategoryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getIncomeCategories: builder.query<Category[], string>({
      async queryFn(uid) {
        try {
          const snap = await getDocs(
            collection(
              db,
              'users',
              uid,
              'incomeCategories',
            ),
          );

          const data = snap.docs.map((doc) => {
            const category = doc.data();

            return {
              id: doc.id,
              ...category,
              createdAt:
                category.createdAt
                  ?.toDate()
                  .toISOString() ?? null,
              updatedAt:
                category.updatedAt
                  ?.toDate()
                  .toISOString() ?? null,
            };
          }) as Category[];

          return { data };
        } catch (error) {
          return { error: toApiError(error) };
        }
      },
      providesTags: [TAGS.INCOME_CATEGORIES],
    }),

    createIncomeCategory: builder.mutation<
      Category,
      { uid: string; data: CategoryFormValues }
    >({
      async queryFn({ uid, data }) {
        try {
          const collectionRef = collection(
            db,
            'users',
            uid,
            'incomeCategories',
          );

          const docRef = await addDoc(collectionRef, {
            ...data,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });

          return { data: { id: docRef.id, ...data } };
        } catch (error) {
          return { error: toApiError(error) };
        }
      },
      invalidatesTags: [TAGS.INCOME_CATEGORIES],
    }),

    editIncomeCategory: builder.mutation<
      void,
      {
        uid: string;
        categoryId: string;
        data: CategoryFormValues;
      }
    >({
      async queryFn({ uid, categoryId, data }) {
        try {
          const docRef = doc(
            db,
            'users',
            uid,
            'incomeCategories',
            categoryId,
          );

          await updateDoc(docRef, {
            ...data,
            updatedAt: serverTimestamp(),
          });

          return { data: undefined };
        } catch (error) {
          return { error: toApiError(error) };
        }
      },
      invalidatesTags: [TAGS.INCOME_CATEGORIES],
    }),

    deleteIncomeCategory: builder.mutation<
      void,
      { uid: string; categoryId: string }
    >({
      async queryFn({ uid, categoryId }) {
        try {
          const docRef = doc(
            db,
            'users',
            uid,
            'incomeCategories',
            categoryId,
          );

          await deleteDoc(docRef);

          return { data: undefined };
        } catch (error) {
          return { error: toApiError(error) };
        }
      },
      invalidatesTags: [TAGS.INCOME_CATEGORIES],
    }),
  }),
});

export const {
  useCreateIncomeCategoryMutation,
  useGetIncomeCategoriesQuery,
  useEditIncomeCategoryMutation,
  useDeleteIncomeCategoryMutation,
} = incomeCategoryApi;
