import type { Product } from './index';

export const productCategories = [
  { value: 'sofa', label: '沙发系列' },
  { value: 'bed', label: '床具系列' },
  { value: 'dining', label: '餐桌椅系列' },
  { value: 'cabinet', label: '柜类系列' },
  { value: 'other', label: '其他家具' },
] as const;

export const getProductCategoryLabel = (category: Product['category']): string => {
  return productCategories.find(c => c.value === category)?.label || category;
};
