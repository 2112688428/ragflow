// 名辉家具真实产品图片分类数据
// 所有图片均为实际交付安装的实物照片

export interface Product {
  id: string;
  name: string;
  image: string;
  category: ProductCategory;
  description?: string;
  // 扩展字段用于详情页和卡片展示
  price?: number;
  material?: string;
  dimensions?: string;
  features?: string[];
  useCases?: string[];
  detailedDescription?: string;
  images?: string[];
}

export type ProductCategory =
  | 'beds'          // 床类
  | 'wardrobes'     // 衣柜
  | 'cabinets'      // 橱柜/储物柜
  | 'desks'         // 书桌/学习区
  | 'living-room'   // 客厅家具
  | 'custom'        // 全屋定制案例

export interface ProductCategoryInfo {
  key: ProductCategory;
  name: string;
  icon: string;
  description: string;
}

// 产品分类信息
export const productCategories: ProductCategoryInfo[] = [
  {
    key: 'beds',
    name: '床具系列',
    icon: '🛏️',
    description: '双人床、儿童床、榻榻米、储物床等',
  },
  {
    key: 'wardrobes',
    name: '衣柜系列',
    icon: '🚪',
    description: '平开门衣柜、推拉门衣柜、衣帽间等',
  },
  {
    key: 'cabinets',
    name: '橱柜收纳',
    icon: '🗄️',
    description: '餐边柜、鞋柜、电视柜、五斗柜等',
  },
  {
    key: 'desks',
    name: '书桌学习区',
    icon: '📚',
    description: '书桌、书柜组合、学习区定制等',
  },
  {
    key: 'living-room',
    name: '客厅家具',
    icon: '🛋️',
    description: '沙发、茶几、餐桌等成品家具',
  },
  {
    key: 'custom',
    name: '全屋定制案例',
    icon: '✨',
    description: '整屋定制、多空间组合方案',
  },
];

// 真实产品图片数据（按类型分类）
export const products: Product[] = [
  // ==================== 床具系列 ====================
  // 双人床/主卧床
  {
    id: 'bed-001',
    name: '原木色软包床头床',
    image: '/products/730610b8952ac8084d169abee1c82700.jpg',
    category: 'beds',
    description: '801#款，原木色实木框架，米白色软包床头',
  },
  {
    id: 'bed-002',
    name: '深色实木床',
    image: '/products/3e6037ac86b608677d9971c7f3f2e9fe.jpg',
    category: 'beds',
    description: '深胡桃木色，米白软包床头，配双床头柜',
  },
  {
    id: 'bed-003',
    name: '白色储物床',
    image: '/products/1731faae40d832733284ce541f2572ef.jpg',
    category: 'beds',
    description: '白色高箱储物床，支持1.8/1.5/1.35/1.2米多种尺寸',
  },
  {
    id: 'bed-004',
    name: '气动高箱储物床',
    image: '/products/293289617df368adde4c8b2adadc1206.jpg',
    category: 'beds',
    description: '深色实木气动床，大容量储物设计',
  },
  {
    id: 'bed-005',
    name: '灰色软包床',
    image: '/products/e38dd3921be2b23225cb74d5c11463e4.jpg',
    category: 'beds',
    description: '灰色软包床头，现代简约风格',
  },
  {
    id: 'bed-006',
    name: '婚床系列',
    image: '/products/93db3c45e990dc8923a7d8961f295a7f.jpg',
    category: 'beds',
    description: '浅灰色软包床头，适合新婚夫妇',
  },
  {
    id: 'bed-007',
    name: '白色简约床',
    image: '/products/c6316876913f28ba3c9d7730bdc36919.jpg',
    category: 'beds',
    description: '白色实木单床，简洁实用设计',
  },

  // 儿童床
  {
    id: 'bed-008',
    name: '粉色公主儿童床',
    image: '/products/7f532ce4a674a37c93696f147bb72689.jpg',
    category: 'beds',
    description: '粉色兔子造型床头，可爱公主风',
  },
  {
    id: 'bed-009',
    name: '米奇主题儿童床',
    image: '/products/20ff80cf5b968402b75b1fab1af67aa7.jpg',
    category: 'beds',
    description: '迪士尼米奇联名款，实木单床',
  },

  // 榻榻米
  {
    id: 'bed-010',
    name: '榻榻米+衣柜组合',
    image: '/products/54dd243fb8c65c44cec1d44c4cf71b3c.jpg',
    category: 'beds',
    description: '整体榻榻米设计，上铺下储，配大衣柜',
  },
  {
    id: 'bed-011',
    name: '简约榻榻米',
    image: '/products/da71baa87c3e4268f257cb4513d8a8fe.jpg',
    category: 'beds',
    description: '原木色榻榻米，带侧边储物柜',
  },

  // 储物床
  {
    id: 'bed-012',
    name: '白色气动储物床',
    image: '/products/d6edfcf76d3212127f7bb6ce5524d3a0.jpg',
    category: 'beds',
    description: '白色气动高箱床，超大储物空间',
  },
  {
    id: 'bed-013',
    name: '白色箱体储物床',
    image: '/products/77e2ddaf3a93e0fdcd18aef21fc0dd8c.jpg',
    category: 'beds',
    description: '白色分体式储物床，可拆卸设计',
  },

  // 上下床
  {
    id: 'bed-014',
    name: '实木上下床',
    image: '/products/f39e007d586a51120c7f98a863eaefe1.jpg',
    category: 'beds',
    description: '原木色双层床，适合二胎家庭',
  },

  // 床头展示
  {
    id: 'bed-015',
    name: '软包床头系列',
    image: '/products/eb6fc60311e7a2b35ee66cd9279da388.jpg',
    category: 'beds',
    description: '多款软包床头展示，支持定制颜色和材质',
  },
  {
    id: 'bed-016',
    name: '灰色软包床头',
    image: '/products/4c2658f9dbf7b9bd3708ede68075dd14.jpg',
    category: 'beds',
    description: '深灰色拉扣软包床头，轻奢风格',
  },
  {
    id: 'bed-017',
    name: '浅灰软包床头',
    image: '/products/bdf56a1e61c93e371b82cedd32dfac9e.jpg',
    category: 'beds',
    description: '浅灰色方格软包床头，北欧风格',
  },
  {
    id: 'bed-018',
    name: '床+床垫展示',
    image: '/products/24916c9781ba2d2290fb616dec7a6fc8.jpg',
    category: 'beds',
    description: '完整床品展示，含床垫搭配效果',
  },
  {
    id: 'bed-019',
    name: '灰色床架+床垫',
    image: '/products/72f8fccd2c8960bf67e3cb374513075b.jpg',
    category: 'beds',
    description: '现代灰色床架，配静感床垫',
  },

  // ==================== 衣柜系列 ====================
  // 平开门衣柜
  {
    id: 'wardrobe-001',
    name: '白色拱形门衣柜',
    image: '/products/0fcc63303c242a782f848ca96b482ccd.jpg',
    category: 'wardrobes',
    description: '法式拱形门设计，带玻璃展示区',
  },
  {
    id: 'wardrobe-002',
    name: '现代简约衣柜',
    image: '/products/6accc05b0f13c63a40839a071c877602.jpg',
    category: 'wardrobes',
    description: '极简平板门，底部抽屉设计',
  },
  {
    id: 'wardrobe-003',
    name: '衣柜+书桌组合',
    image: '/products/6631ebf73c4b2323aa1ffc7b8566f338.jpg',
    category: 'wardrobes',
    description: '一体式设计，左侧衣柜右侧书桌',
  },
  {
    id: 'wardrobe-004',
    name: '亮面白色衣柜',
    image: '/products/99ba17b0daf77966b97735a42b7341bb.jpg',
    category: 'wardrobes',
    description: 'UV亮面门板，黑色长拉手',
  },
  {
    id: 'wardrobe-005',
    name: '白色衣柜带抽屉',
    image: '/products/9ce99b3a7f3012b01c1aac74d7a1bd71.jpg',
    category: 'wardrobes',
    description: '经典四门设计，左下三抽屉',
  },
  {
    id: 'wardrobe-006',
    name: '原木色拉手衣柜',
    image: '/products/8fb834f2aa481ca95eb76b74e40e655d.jpg',
    category: 'wardrobes',
    description: '暖白色门板，玫瑰金长拉手',
  },
  {
    id: 'wardrobe-007',
    name: '金拉手衣柜',
    image: '/products/6cb3433e82a1b6f946542ba77ec8b505.jpg',
    category: 'wardrobes',
    description: '白色柜体，金色长条拉手',
  },
  {
    id: 'wardrobe-008',
    name: '银色拉手衣柜',
    image: '/products/e31b7078ff4e273e84113944c050d16b.jpg',
    category: 'wardrobes',
    description: '浅灰色柜体，银色短拉手',
  },

  // 推拉门衣柜
  {
    id: 'wardrobe-009',
    name: '白色推拉门衣柜A',
    image: '/products/f10086f849dad88ebf4cbdadd0df78b8.jpg',
    category: 'wardrobes',
    description: '三扇推拉门，顶部吊柜设计',
  },
  {
    id: 'wardrobe-010',
    name: '白色推拉门衣柜B',
    image: '/products/8b80c533d12b93937dcf8351b98406bc.jpg',
    category: 'wardrobes',
    description: '四扇推拉门，超大衣柜容量',
  },
  {
    id: 'wardrobe-011',
    name: '推拉门衣柜C',
    image: '/products/49ebdcb57834843ad268f96d97f5384c.jpg',
    category: 'wardrobes',
    description: '两扇推拉门，适合小户型',
  },
  {
    id: 'wardrobe-012',
    name: '推拉门衣柜D',
    image: '/products/df4751681605df781e09b384cc8f666c.jpg',
    category: 'wardrobes',
    description: '两扇推拉门+顶柜，经典款式',
  },

  // 灰色系衣柜
  {
    id: 'wardrobe-013',
    name: '灰色衣柜施工中',
    image: '/products/c75846163bfd9843dcf3fc7614f4fb13.jpg',
    category: 'wardrobes',
    description: '高级灰PET门板，黑拉手',
  },
  {
    id: 'wardrobe-014',
    name: '灰色整墙衣柜',
    image: '/products/da23db746938b260ec40cde84da25a91.jpg',
    category: 'wardrobes',
    description: '通顶灰色衣柜，一门到顶设计',
  },

  // ==================== 橱柜收纳系列 ====================
  // 餐边柜
  {
    id: 'cabinet-001',
    name: '餐边柜带玻璃门',
    image: '/products/9f53fa4454f57454b6a556050f06041d.jpg',
    category: 'cabinets',
    description: '上玻璃下掩门，中间开放格放小家电',
  },
  {
    id: 'cabinet-002',
    name: '餐边柜带冰箱位',
    image: '/products/a78b74b1690b3839bdb4443bb38187bf.jpg',
    category: 'cabinets',
    description: '左侧预留冰箱位，右侧储物柜',
  },
  {
    id: 'cabinet-003',
    name: '灰色餐边柜',
    image: '/products/32635bf9ab1ef29ce5bad81390de7cfd.jpg',
    category: 'cabinets',
    description: '灰色系餐边柜，配同色冰箱',
  },
  {
    id: 'cabinet-004',
    name: '多功能餐边柜',
    image: '/products/1ebc3c721a2b340a6db0f247c43809bb.jpg',
    category: 'cabinets',
    description: '中间开放台面，可放电热水壶等',

  },

  // 鞋柜/玄关柜
  {
    id: 'cabinet-005',
    name: '现代鞋柜',
    image: '/products/1c75815d12eb4fa77faae169abb60b20.jpg',
    category: 'cabinets',
    description: '左侧酒柜展示区，右侧鞋柜+换鞋凳',
  },
  {
    id: 'cabinet-006',
    name: '玄关鞋柜',
    image: '/products/2816fc18b08bd060362e3b7747bd3685.jpg',
    category: 'cabinets',
    description: '薄款玄关柜，适合小户型入户',
  },
  {
    id: 'cabinet-007',
    name: '大容量鞋柜',
    image: '/products/c83370bad536ec5fb25422da1da2ff9b.jpg',
    category: 'cabinets',
    description: '上下分区设计，中间留空放钥匙',
  },
  {
    id: 'cabinet-008',
    name: '入户柜',
    image: '/products/9b508a74cd5928350155893114db7354.jpg',
    category: 'cabinets',
    description: '入户整墙柜，超强收纳能力',
  },
  {
    id: 'cabinet-009',
    name: '玄关柜B',
    image: '/products/b413a6db9567764abad1b5b33c57e088.jpg',
    category: 'cabinets',
    description: '上柜+下柜+中间台面设计',
  },

  // 电视柜
  {
    id: 'cabinet-010',
    name: '整墙电视柜（施工中）',
    image: '/products/f7bd81a158290a45adb9c82db9181018.jpg',
    category: 'cabinets',
    description: '整墙电视柜，左侧高柜+右侧地柜',
  },
  {
    id: 'cabinet-011',
    name: '电视背景墙柜',
    image: '/products/285d1d6a0b1eae93f9bafcc6fd37a274.jpg',
    category: 'cabinets',
    description: '电视背景墙一体化设计，带岩板装饰',
  },
  {
    id: 'cabinet-012',
    name: '电视柜组合',
    image: '/products/d555b93690596f422704c7030f67fcac.jpg',
    category: 'cabinets',
    description: '左右对称电视柜，中间留空放电视',
  },
  {
    id: 'cabinet-013',
    name: '简易电视柜',
    image: '/products/55210c9f2b1ce186f19bff6d04db14b6.jpg',
    category: 'cabinets',
    description: '白色双层开放式电视柜',
  },

  // 五斗柜
  {
    id: 'cabinet-014',
    name: '白色五斗柜',
    image: '/products/9621088f7a8fd389b506e327d2e61714.jpg',
    category: 'cabinets',
    description: '五抽设计，细长黑拉手',
  },
  {
    id: 'cabinet-015',
    name: '深色五斗柜',
    image: '/products/a78b74b1690b3839bdb4443bb38187bf.jpg',
    category: 'cabinets',
    description: '深灰+白拼色，时尚百搭',
  },
  {
    id: 'cabinet-016',
    name: '斗柜+衣柜一体',
    image: '/products/70e43dbffddd13b9c6bf12b34814789c.jpg',
    category: 'cabinets',
    description: '左侧单门+右侧四抽，功能齐全',
  },
  {
    id: 'cabinet-017',
    name: '灰色五斗柜',
    image: '/products/0e2ba49e2894c28ba21490ef7bfa16d8.jpg',
    category: 'cabinets',
    description: '浅灰色五斗柜，适合卧室收纳',
  },

  // 阳台柜
  {
    id: 'cabinet-018',
    name: '阳台洗衣机柜',
    image: '/products/65dd20727c7a2147ac5d24f848123f76.jpg',
    category: 'cabinets',
    description: '包覆洗衣机烘干机，上方吊柜储物',
  },
  {
    id: 'cabinet-019',
    name: '阳台储物柜',
    image: '/products/cf67710934ef2a743b0aeb02b92185ae.jpg',
    category: 'cabinets',
    description: '阳台整墙储物柜，充分利用空间',
  },
  {
    id: 'cabinet-020',
    name: '阳台吊柜',
    image: '/products/3fd84c231916543c1ea6a36899c8d3fe.jpg',
    category: 'cabinets',
    description: '阳台上方吊柜，不占地面空间',
  },
  {
    id: 'cabinet-021',
    name: '阳台柜组合',
    image: '/products/61d7970af7b79072985b334013a6e6a4.jpg',
    category: 'cabinets',
    description: '上柜+下柜+飘窗柜组合',
  },

  // 厨房吊柜
  {
    id: 'cabinet-022',
    name: '厨房吊柜A',
    image: '/products/e2a750f9ca8e7c3d3af69e6493a2de42.jpg',
    category: 'cabinets',
    description: '白色三联吊柜，下方预留电器位',
  },
  {
    id: 'cabinet-023',
    name: '厨房吊柜B',
    image: '/products/c98455c8e8f5d2d5998e543bfb485935.jpg',
    category: 'cabinets',
    description: '浅灰色双开门吊柜',
  },

  // ==================== 书桌学习区 ====================
  {
    id: 'desk-001',
    name: '书桌书柜一体（弧形）',
    image: '/products/c5f1e1efc4344383ab2a9262a12e7cd8.jpg',
    category: 'desks',
    description: '转角弧形书桌，上方开放书架',
  },
  {
    id: 'desk-002',
    name: '书桌书柜组合（工厂）',
    image: '/products/f04a890b0939fc95782b54c26f69e8f8.jpg',
    category: 'desks',
    description: '原木色+白色拼色，上柜下桌设计',
  },
  {
    id: 'desk-003',
    name: '书桌书柜组合（展厅）',
    image: '/products/9c35638f28e3a962abd9d2d9a411af18.jpg',
    category: 'desks',
    description: '白色主调，左侧单门柜+右侧书桌',
  },
  {
    id: 'desk-004',
    name: '简约书桌',
    image: '/products/7e19220e8ed42690911b5b534f0c786b.jpg',
    category: 'desks',
    description: '白色简约书桌，一抽一门设计',
  },

  // ==================== 客厅家具 ====================
  // 沙发
  {
    id: 'sofa-001',
    name: '浅灰色科技布沙发',
    image: '/products/7149271a354b96e46ddfcb243eb76c40.jpg',
    category: 'living-room',
    description: '现代简约风，头层真皮质感',
  },
  {
    id: 'sofa-002',
    name: '米白色真皮沙发',
    image: '/products/07e3b078a4216289f3c737bab2d8ea49.jpg',
    category: 'living-room',
    description: '意大利进口头层牛皮，2.85米三人位',
  },

  // 茶几
  {
    id: 'table-001',
    name: '圆形岩板茶几',
    image: '/products/03071fbe6edba68f8282bfa1d069c63f.jpg',
    category: 'living-room',
    description: 'C168圆，双层岩板70x50，带抽屉',
  },
  {
    id: 'table-002',
    name: '圆形茶几（展厅）',
    image: '/products/c9c0f2039c9f401ea4a92cef820f6b4f.jpg',
    category: 'living-room',
    description: '双层圆形茶几，大理石纹路',
  },

  // 餐桌
  {
    id: 'table-003',
    name: '玻璃餐桌',
    image: '/products/c7914202d9cbf83da3834058ff3af38b.jpg',
    category: 'living-room',
    description: 'K21栗子色，钢化玻璃桌面',
  },

  // ==================== 全屋定制案例 ====================
  {
    id: 'custom-001',
    name: '客厅整墙定制柜',
    image: '/products/992e369b57e07324227d08a542e4ebf8.jpg',
    category: 'custom',
    description: '法式风格客厅柜，拱形门+玻璃展示区',
  },
  {
    id: 'custom-002',
    name: '整墙书柜',
    image: '/products/09c9b1b8a71c3c483fe54c7aff5e9883.jpg',
    category: 'custom',
    description: '不规则格子书柜，艺术感十足',
  },
  {
    id: 'custom-003',
    name: '衣帽间安装中',
    image: '/products/1c614de4632657806b81ee5531023ef0.jpg',
    category: 'custom',
    description: '阳台衣帽间，现场安装实拍',
  },
  {
    id: 'custom-004',
    name: '衣柜内部结构',
    image: '/products/ae022a6429f5500adbc48c69931d305b.jpg',
    category: 'custom',
    description: '衣柜内部格局展示，挂衣区+叠放区+抽屉',
  },
  {
    id: 'custom-005',
    name: '榻榻米房间全貌',
    image: '/products/54dd243fb8c65c44cec1d44c4cf71b3c.jpg',
    category: 'custom',
    description: '榻榻米+衣柜+书桌一体化定制',
  },
];

// 根据分类获取产品
export function getProductsByCategory(category: ProductCategory): Product[] {
  return products.filter((product) => product.category === category);
}

// 获取所有分类的产品数量统计
export function getCategoryCount(): Record<ProductCategory, number> {
  const count = {} as Record<ProductCategory, number>;
  productCategories.forEach((cat) => {
    count[cat.key] = products.filter((p) => p.category === cat.key).length;
  });
  return count;
}

// ==================== 向后兼容导出（供 ProductDetail 等页面使用）====================

// 扩展产品类型，包含旧版字段
interface LegacyProduct extends Omit<Product, 'category'> {
  category: string;
  price?: number;
  description: string;
  material?: string;
  dimensions?: string;
  features: string[];
  useCases: string[];
  detailedDescription?: string;
  images?: string[];
}

// 将新产品格式转换为旧格式（用于详情页）
const legacyProducts: LegacyProduct[] = products.map((p) => ({
  ...p,
  price: undefined,
  description: p.description || `${p.name} - 名辉家具全屋定制实物案例`,
  material: 'E0级环保板材 / 实木框架',
  dimensions: '支持定制尺寸',
  features: [
    '免费上门量房设计',
    '环保E0级板材',
    '专业团队上门安装',
    '质保五年售后服务',
    '支持个性化定制',
  ],
  useCases: ['主卧', '次卧', '儿童房', '书房', '客厅'],
  detailedDescription: undefined,
  images: [p.image],
}));

// 向后兼容的导出名称
export const productsData = legacyProducts;
