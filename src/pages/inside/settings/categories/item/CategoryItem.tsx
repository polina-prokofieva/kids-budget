import { auth } from '@fb/firebase';
import { IconButton } from '@ui/buttons/icon-button/IconButton';
import { FormError } from '@ui/form/error/FormError';
import { Pencil, Trash2 } from 'lucide-react';

import { useDeleteIncomeCategoryMutation } from '../_api/income';
import type { Category } from '../_types/categories';
import styles from './CategoryItem.module.less';

type Props = {
  category: Category;
  onEdit: (category: Category) => void;
};

export const CategoryItem = ({
  category,
  onEdit,
}: Props) => {
  const { id, name, description } = category;

  const [deleteIncomeCategory, { isLoading, error }] =
    useDeleteIncomeCategoryMutation();

  const firebaseUser = auth.currentUser;
  const uid = firebaseUser?.uid;

  const deleteCategory = () => {
    if (!uid) return;

    deleteIncomeCategory({ uid, categoryId: id });
  };

  return (
    <li className={styles.CategoryItem}>
      <div className={styles.name}>{name}</div>

      <div className={styles.description}>
        {description}
      </div>

      <div className={styles.actions}>
        <IconButton
          Icon={Trash2}
          appearance='danger'
          aria-label='Delete category'
          disabled={isLoading}
          onClick={deleteCategory}
        />
        <IconButton
          Icon={Pencil}
          appearance='secondary'
          aria-label='Edit category'
          onClick={() => onEdit(category)}
        />
      </div>

      {error && <FormError>{error.message}</FormError>}
    </li>
  );
};
