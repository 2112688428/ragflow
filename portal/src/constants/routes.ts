export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  NEWS: '/news', // 家居指南
  NEWS_DETAIL: (id: string) => `/news/${id}`,
  PRODUCTS: '/products',
  PRODUCT_DETAIL: (id: string) => `/products/${id}`,
  CONTACT: '/contact',
  COMMENTS: '/comments', // 客户评价
  CHAT: '/chat',
  CHAT_DETAIL: (id: string) => `/chat/${id}`,
  KNOWLEDGE_BASE: '/knowledge-base',
  KNOWLEDGE_BASE_DETAIL: (id: string) => `/knowledge-base/${id}`,
  AGENTS: '/agents',
} as const;

export const ROUTE_TITLES: Record<string, string> = {
  [ROUTES.HOME]: '首页 - 名辉家具',
  [ROUTES.ABOUT]: '关于我们 - 名辉家具',
  [ROUTES.NEWS]: '家居指南 - 名辉家具',
  [ROUTES.PRODUCTS]: '产品中心 - 名辉家具',
  [ROUTES.CONTACT]: '联系我们 - 名辉家具',
  [ROUTES.COMMENTS]: '客户评价 - 名辉家具',
  [ROUTES.CHAT]: 'AI 智能问答 - 名辉家具',
  [ROUTES.KNOWLEDGE_BASE]: '家具知识库 - 名辉家具',
  [ROUTES.AGENTS]: 'AI 应用商店 - 名辉家具',
};
