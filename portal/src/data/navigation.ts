export interface NavItem {
  label: string;
  path: string;
  icon?: string;
  children?: NavItem[];
}

export const navigation: NavItem[] = [
  { label: '首页', path: '/', icon: '🏠' },
  {
    label: '产品中心',
    path: '/products',
    icon: '🪑',
    children: [
      { label: '全部产品', path: '/products' },
      { label: '床具系列', path: '/products?category=beds' },
      { label: '衣柜系列', path: '/products?category=wardrobes' },
      { label: '橱柜收纳', path: '/products?category=cabinets' },
      { label: '书桌学习区', path: '/products?category=desks' },
      { label: '客厅家具', path: '/products?category=living-room' },
      { label: '全屋定制', path: '/products?category=custom' },
    ],
  },
  {
    label: '家居指南',
    path: '/news',
    icon: '💡',
    children: [
      { label: '全部文章', path: '/news' },
      { label: '生活小妙招', path: '/news?category=tips' },
      { label: '家具保养', path: '/news?category=maintenance' },
      { label: '安装教程', path: '/news?category=tutorial' },
      { label: '设计灵感', path: '/news?category=design' },
    ],
  },
  { label: '客户评价', path: '/comments', icon: '⭐' },
  {
    label: '智能服务',
    path: '/chat',
    icon: '🤖',
    children: [
      { label: 'AI 智能问答', path: '/chat' },
      { label: '家具知识库', path: '/knowledge-base' },
      { label: 'AI 应用', path: '/agents' },
    ],
  },
  { label: '关于我们', path: '/about', icon: '🏢' },
  { label: '联系我们', path: '/contact', icon: '📞' },
];

export const brandInfo = {
  name: '名辉家具',
  fullName: '武汉名辉家具有限公司',
  slogan: '品质生活，从家开始',
  address: '武汉市汉阳区江堤中路17号名辉家具',
  phone: '027-84567890',
  email: 'contact@minghui-furniture.com',
  wechat: 'xp13697320682',
  douyin: 'dynztpi2bdjf',
  description: '名辉家具创立于2008年，专注于高品质家具的研发与制造，致力于为每一个家庭打造温馨舒适的居住空间。全屋定制专家，支持上门测量设计安装一站式服务。',
};
