import { useState } from 'react';
import { Button } from '@ui/buttons/button/Button';

import type { Category } from '../_types/categories';
import { CategoryForm } from './form/CategoryForm';
import styles from './IncomeCategories.module.less';
import { CategoryList } from './list/CategoryList';

export const IncomeCategories = () => {
  const [isFormOpened, setIsFormOpened] = useState(false);
  const [editedCategory, setEditedCategory] =
    useState<Category | null>(null);

  const openForm = (category: Category | null) => {
    setEditedCategory(category);
    setIsFormOpened(true);
  };

  const closeForm = () => {
    setIsFormOpened(false);
  };

  return (
    <div className={styles.IncomeCategories}>
      <div className={styles.list}>
        {!isFormOpened && (
          <Button onClick={() => openForm(null)}>
            Add new category
          </Button>
        )}
        <CategoryList onEdit={openForm} />
      </div>

      {isFormOpened && (
        <CategoryForm
          // Remount to reset the fields when another category is picked
          key={editedCategory?.id ?? 'new'}
          category={editedCategory}
          closeForm={closeForm}
        />
      )}
    </div>
  );
};
