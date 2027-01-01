import { auth } from '@fb/firebase';
import { skipToken } from '@reduxjs/toolkit/query';
import { FormError } from '@ui/form/error/FormError';

import { useGetIncomeCategoriesQuery } from '../../_api/income';
import type { Category } from '../../_types/categories';
import { CategoryItem } from '../../item/CategoryItem';
import styles from './CategoryList.module.less';

type Props = {
  onEdit: (category: Category) => void;
};

export const CategoryList = ({ onEdit }: Props) => {
  const firebaseUser = auth.currentUser;

  const { data, error } = useGetIncomeCategoriesQuery(
    firebaseUser?.uid ?? skipToken,
  );

  return (
    <>
      {error && <FormError>{error.message}</FormError>}

      {data && (
        <ul className={styles.CategoryList}>
          {data.map((category) => (
            <CategoryItem
              key={category.id}
              category={category}
              onEdit={onEdit}
            />
          ))}
        </ul>
      )}
    </>
  );
};
