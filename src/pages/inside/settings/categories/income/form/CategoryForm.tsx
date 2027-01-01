import { useEffect, useRef } from 'react';
import {
  type SubmitHandler,
  useForm,
} from 'react-hook-form';
import { MOBILE_QUERY } from '@consts/breakpoints';
import { auth } from '@fb/firebase';
import { Button } from '@ui/buttons/button/Button';
import { FormError } from '@ui/form/error/FormError';

import {
  useCreateIncomeCategoryMutation,
  useEditIncomeCategoryMutation,
} from '../../_api/income';
import type { Category } from '../../_types/categories';
import type { CategoryFormValues } from '../../_types/form';
import styles from './CategoryForm.module.less';

type Props = {
  category: Category | null;
  closeForm: () => void;
};

export const CategoryForm = ({
  category,
  closeForm,
}: Props) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CategoryFormValues>({
    defaultValues: {
      name: category?.name ?? '',
      description: category?.description ?? '',
    },
  });

  const [createIncomeCategory, createState] =
    useCreateIncomeCategoryMutation();
  const [editIncomeCategory, editState] =
    useEditIncomeCategoryMutation();

  const { isLoading, error } = category
    ? editState
    : createState;

  const formRef = useRef<HTMLFormElement>(null);

  // On mobile the form is above the list, so it can be off the
  // screen when a category further down is edited
  useEffect(() => {
    if (window.matchMedia(MOBILE_QUERY).matches) {
      formRef.current?.scrollIntoView({ block: 'nearest' });
    }
  }, []);

  const firebaseUser = auth.currentUser;
  const uid = firebaseUser?.uid;

  const submit: SubmitHandler<CategoryFormValues> = async (
    values: CategoryFormValues,
  ) => {
    if (!uid) return;

    const data = { ...values, name: values.name.trim() };

    const result = category
      ? await editIncomeCategory({
          uid,
          categoryId: category.id,
          data,
        })
      : await createIncomeCategory({ uid, data });

    if (!result.error) closeForm();
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit(submit)}
      className={styles.CategoryForm}
    >
      <input
        type='text'
        placeholder='Category name'
        {...register('name', {
          validate: (name) => !!name.trim(),
        })}
      />
      {errors.name && (
        <FormError>Name is required</FormError>
      )}

      <input
        type='text'
        placeholder='Category description'
        {...register('description')}
      />

      {error && <FormError>{error.message}</FormError>}

      <div className={styles.actions}>
        <Button
          type='button'
          onClick={closeForm}
          variant='alt'
        >
          Cancel
        </Button>
        <Button
          type='submit'
          disabled={isLoading}
        >
          {category ? 'Save' : 'Add'}
        </Button>
      </div>
    </form>
  );
};
