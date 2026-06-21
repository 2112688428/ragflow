import type { News } from './index';

export { News };

export const newsCategories = [
  { value: 'company', label: '公司新闻' },
  { value: 'industry', label: '行业动态' },
  { value: 'announcement', label: '公告通知' },
] as const;

export const getNewsCategoryLabel = (category: News['category']): string => {
  return newsCategories.find(c => c.value === category)?.label || category;
};
