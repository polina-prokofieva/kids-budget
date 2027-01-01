import type { Category } from './categories';

export type CategoryFormValues = Pick<
  Category,
  'name' | 'description'
>;
