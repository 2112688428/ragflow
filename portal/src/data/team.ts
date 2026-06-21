import type { TeamMember } from '@/types';

export const teamData: TeamMember[] = [
  {
    id: 'team-001',
    name: '熊和慎',
    position: '创始人 & CEO',
    avatar: '/images/team/zhang-jianguo.jpg',
    bio: '从事家具行业30余年，曾获得"中国家具行业杰出企业家"称号。带领名辉家具从一家小型作坊发展成为华中地区知名的家具品牌。',
    socialLinks: {
      email: 'zhangjg@minghui-furniture.com',
    },
  },
  {
    id: 'team-002',
    name: '聪',
    position: '首席设计师',
    avatar: '/images/team/li-ting.jpg',
    bio: '毕业于米兰理工大学设计学院，拥有15年家具设计经验。作品多次获得红点设计奖和iF设计奖。擅长将东方美学与现代设计语言相融合。',
    socialLinks: {
      linkedin: 'https://linkedin.com/in/liting-design',
      email: 'liting@minghui-furniture.com',
    },
  },
  {
    id: 'team-003',
    name: '曾经理',
    position: '生产总监 & 营销总监',
    avatar: '/images/team/wang-qiang.jpg',
    bio: '负责工厂生产管理20年，精通精益生产体系。主导建立了名辉家具的质量管理体系，确保每一件出厂产品都符合最高标准。',
    socialLinks: {
      email: 'wangqiang@minghui-furniture.com',
    },
  },
  {
    id: 'team-004',
    name: '鹏',
    position: 'AI架构师',
    avatar: '/images/team/chen-siyu.jpg',
    bio: '拥有丰富的品牌营销经验，擅长数字营销和新零售渠道建设。推动名辉家具线上线下融合发展，实现销售额连续三年增长超30%。',
    socialLinks: {
      linkedin: 'https://linkedin.com/in/chensiyu-marketing',
      email: 'chensy@minghui-furniture.com',
    },
  },
];
