// 家居指南精美图片资源
// 使用 picsum.photos（国内可访问）+ 多级备用方案

export interface ImageResource {
  id: string;
  url: string;
  alt: string;
  category: 'tips' | 'maintenance' | 'tutorial' | 'design' | 'hero' | 'banner';
}

// Hero/Banner 大图
export const heroImages = {
  home: { url: 'https://picsum.photos/seed/hero-home/1920/1080', alt: '现代简约客厅设计' },
  guide: { url: 'https://picsum.photos/seed/hero-guide/1920/1080', alt: '温馨家居生活空间' },
  knowledge: { url: 'https://picsum.photos/seed/hero-kb/1920/1080', alt: '知识文库' },
};

// 分类主题图片
export const categoryImages: Record<string, { url: string; alt: string }> = {
  tips: { url: 'https://picsum.photos/seed/cat-tips/800/500', alt: '家居收纳整理技巧' },
  maintenance: { url: 'https://picsum.photos/seed/cat-care/800/500', alt: '家具保养护理' },
  tutorial: { url: 'https://picsum.photos/seed/cat-tutorial/800/500', alt: 'DIY安装教程' },
  design: { url: 'https://picsum.photos/seed/cat-design/800/500', alt: '室内设计灵感' },
};

// 文章封面图片库（按文章ID映射）- 使用 picsum.photos 确保国内可访问
export const articleCoverImages: Record<string, string> = {
  // 生活小妙招
  'guide-001': 'https://picsum.photos/seed/g001-wardrobe/800/500',
  'guide-002': 'https://picsum.photos/seed/g002-kitchen/800/500',
  'guide-003': 'https://picsum.photos/seed/g003-cabinet/800/500',
  'guide-004': 'https://picsum.photos/seed/g004-storage/800/500',
  'guide-005': 'https://picsum.photos/seed/g005-tips/800/500',
  // 家具保养
  'guide-006': 'https://picsum.photos/seed/g006-clean/800/500',
  'guide-007': 'https://picsum.photos/seed/g007-wood/800/500',
  'guide-008': 'https://picsum.photos/seed/g008-leather/800/500',
  'guide-009': 'https://picsum.photos/seed/g009-care/800/500',
  // 安装教程
  'guide-010': 'https://picsum.photos/seed/g010-install/800/500',
  'guide-011': 'https://picsum.photos/seed/g011-diy/800/500',
  'guide-012': 'https://picsum.photos/seed/g012-tools/800/500',
  // 设计灵感
  'guide-013': 'https://picsum.photos/seed/g013-modern/800/500',
  'guide-014': 'https://picsum.photos/seed/g014-bedroom/800/500',
  'guide-015': 'https://picsum.photos/seed/g015-living/800/500',
  'guide-016': 'https://picsum.photos/seed/g016-design/800/500',
};

// 获取文章封面图的辅助函数，带备用方案
export function getArticleCoverImage(articleId: string): string {
  return (
    articleCoverImages[articleId] ||
    `https://picsum.photos/seed/${articleId}/800/500`
  );
}

// 文章内嵌图片（用于内容展示）
export const inlineImages = {
  wardrobe: 'https://picsum.photos/seed/img-wardrobe/1200/800',
  kitchenStorage: 'https://picsum.photos/seed/img-kitchen/1200/800',
  livingRoom: 'https://picsum.photos/seed/img-living/1200/800',
  woodCare: 'https://picsum.photos/seed/img-woodcare/1200/800',
  leatherCare: 'https://picsum.photos/seed/img-leather/1200/800',
  cleaning: 'https://picsum.photos/seed/img-cleaning/1200/800',
  installation: 'https://picsum.photos/seed/img-install/1200/800',
  tools: 'https://picsum.photos/seed/img-tools/1200/800',
  diy: 'https://picsum.photos/seed/img-diy/1200/800',
  modernDesign: 'https://picsum.photos/seed/img-modern/1200/800',
  bedroom: 'https://picsum.photos/seed/img-bedroom/1200/800',
  diningRoom: 'https://picsum.photos/seed/img-dining/1200/800',
  bathroom: 'https://picsum.photos/seed/img-bathroom/1200/800',
};

// 产品展示图片
export const productImages = {
  sofa: [
    'https://picsum.photos/seed/prod-sofa1/600/400',
    'https://picsum.photos/seed/prod-sofa2/600/400',
    'https://picsum.photos/seed/prod-sofa3/600/400',
  ],
  bed: [
    'https://picsum.photos/seed/prod-bed1/600/400',
    'https://picsum.photos/seed/prod-bed2/600/400',
    'https://picsum.photos/seed/prod-bed3/600/400',
  ],
  cabinet: [
    'https://picsum.photos/seed/prod-cabinet1/600/400',
    'https://picsum.photos/seed/prod-cabinet2/600/400',
    'https://picsum.photos/seed/prod-cabinet3/600/400',
  ],
  table: [
    'https://picsum.photos/seed/prod-table1/600/400',
    'https://picsum.photos/seed/prod-table2/600/400',
    'https://picsum.photos/seed/prod-table3/600/400',
  ],
};
