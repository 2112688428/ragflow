import { useState, useMemo } from 'react';
import { Search, Grid3X3, LayoutGrid, Image as ImageIcon } from 'lucide-react';
import Input from '@/components/ui/Input';
import {
  products,
  productCategories,
  type ProductCategory,
  getProductsByCategory,
} from '@/data/products';

// 图片查看模态框组件
function ImageModal({
  product,
  onClose,
}: {
  product: (typeof products)[0];
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-5xl w-full max-h-[90vh] overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 关闭按钮 */}
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-white/80 hover:text-white transition-colors text-sm"
        >
          按 ESC 或点击背景关闭
        </button>

        {/* 图片 */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-auto rounded-lg shadow-2xl"
        />

        {/* 产品信息 */}
        <div className="mt-4 bg-white rounded-lg p-4">
          <h3 className="text-lg font-semibold text-slate-800 mb-1">{product.name}</h3>
          {product.description && (
            <p className="text-sm text-slate-600">{product.description}</p>
          )}
        </div>
      </div>
    </div>
  );
}

// 产品卡片组件（优化版）
function ProductCard({
  product,
  onClick,
}: {
  product: (typeof products)[0];
  onClick: () => void;
}) {
  return (
    <div
      className="group cursor-pointer bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-slate-100"
      onClick={onClick}
    >
      {/* 图片容器 */}
      <div className="aspect-[4/3] overflow-hidden bg-slate-100 relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* 悬浮遮罩 */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
          <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 text-primary-700 px-4 py-2 rounded-full text-sm font-medium">
            查看详情
          </span>
        </div>
      </div>

      {/* 产品信息 */}
      <div className="p-4">
        <h3 className="font-medium text-slate-800 truncate group-hover:text-primary-600 transition-colors">
          {product.name}
        </h3>
        {product.description && (
          <p className="text-xs text-slate-500 mt-1 line-clamp-2">{product.description}</p>
        )}
      </div>
    </div>
  );
}

// 分类统计卡片
function CategoryCard({
  category,
  count,
  isActive,
  onClick,
}: {
  category: (typeof productCategories)[0];
  count: number;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-3 px-5 py-4 rounded-xl border-2 transition-all ${
        isActive
          ? 'border-primary-500 bg-primary-50 text-primary-700'
          : 'border-slate-200 bg-white text-slate-600 hover:border-primary-300 hover:bg-slate-50'
      }`}
    >
      <span className="text-2xl">{category.icon}</span>
      <div className="text-left">
        <div className="font-medium">{category.name}</div>
        <div className="text-xs opacity-70">{count} 款产品</div>
      </div>
    </button>
  );
}

export default function Products() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'all'>('all');
  const [selectedProduct, setSelectedProduct] = useState<(typeof products)[0] | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'dense'>('grid');

  // 计算各分类数量
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: products.length };
    productCategories.forEach((cat) => {
      counts[cat.key] = getProductsByCategory(cat.key).length;
    });
    return counts;
  }, []);

  // 筛选产品
  const filteredProducts = useMemo(() => {
    let result = activeCategory === 'all' ? products : getProductsByCategory(activeCategory);

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          (product.description?.toLowerCase().includes(query) ?? false)
      );
    }

    return result;
  }, [activeCategory, searchQuery]);

  // 键盘事件处理
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape' && selectedProduct) {
      setSelectedProduct(null);
    }
  };

  return (
    <div onKeyDown={handleKeyDown}>
      {/* Hero - 更有冲击力的设计 */}
      <section className="bg-gradient-to-br from-primary-900 via-primary-800 to-accent-600 text-white py-16 md:py-20 relative overflow-hidden">
        {/* 装饰元素 */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-48 h-48 bg-accent-400 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm mb-6">
            <ImageIcon size={16} />
            <span>真实案例 · 实物拍摄</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            全屋定制产品展示
          </h1>
          <p className="text-primary-200 text-lg max-w-2xl mx-auto leading-relaxed">
            名辉家具全屋定制实物交付案例，每一张都是真实的安装现场照片。
            <br />
            涵盖衣柜、床具、橱柜、书桌等各类定制家具，支持上门测量、设计、安装一站式服务。
          </p>

          {/* 统计数据 */}
          <div className="flex justify-center gap-8 mt-8">
            <div className="text-center">
              <div className="text-3xl font-bold">{products.length}+</div>
              <div className="text-sm text-primary-200">真实案例</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">{productCategories.length}</div>
              <div className="text-sm text-primary-200">产品系列</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">100%</div>
              <div className="text-sm text-primary-200">实物交付</div>
            </div>
          </div>
        </div>
      </section>

      {/* 内容区域 */}
      <section className="py-12 md:py-16 bg-slate-50 min-h-screen">
        <div className="container mx-auto px-4">
          {/* 搜索和视图控制 */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="flex-1 max-w-md">
              <Input
                placeholder="搜索产品名称或描述..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                leftIcon={<Search size={18} />}
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-primary-100 text-primary-600'
                    : 'bg-white text-slate-400 hover:text-slate-600'
                }`}
                title="常规网格"
              >
                <LayoutGrid size={20} />
              </button>
              <button
                onClick={() => setViewMode('dense')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'dense'
                    ? 'bg-primary-100 text-primary-600'
                    : 'bg-white text-slate-400 hover:text-slate-600'
                }`}
                title="紧凑网格"
              >
                <Grid3X3 size={20} />
              </button>
            </div>
          </div>

          {/* 分类选择器 - 卡片式 */}
          <div className="mb-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              <CategoryCard
                key="all"
                category={{ key: 'all' as ProductCategory, name: '全部产品', icon: '🏠', description: '' }}
                count={categoryCounts['all']}
                isActive={activeCategory === 'all'}
                onClick={() => setActiveCategory('all')}
              />
              {productCategories.map((category) => (
                <CategoryCard
                  key={category.key}
                  category={category}
                  count={categoryCounts[category.key]}
                  isActive={activeCategory === category.key}
                  onClick={() => setActiveCategory(category.key)}
                />
              ))}
            </div>
          </div>

          {/* 当前分类标题 */}
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-slate-800">
                  {activeCategory === 'all'
                    ? '全部产品'
                    : productCategories.find((c) => c.key === activeCategory)?.name}
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  共找到 <span className="font-medium text-primary-600">{filteredProducts.length}</span> 款产品
                  {searchQuery && (
                    <span>
                      {' '}
                      (搜索: "<span className="text-primary-600">{searchQuery}</span>")
                    </span>
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* 产品网格 */}
          {filteredProducts.length > 0 ? (
            <div
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
                  : 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3'
              }
            >
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onClick={() => setSelectedProduct(product)}
                />
              ))}
            </div>
          ) : (
            /* 空状态 */
            <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-200">
              <Search size={56} className="mx-auto text-slate-300 mb-4" />
              <h3 className="text-lg font-medium text-slate-600 mb-2">未找到匹配的产品</h3>
              <p className="text-sm text-slate-400 mb-4">
                尝试调整搜索关键词或选择其他分类
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                }}
                className="px-6 py-2 bg-primary-600 text-white rounded-full text-sm font-medium hover:bg-primary-700 transition-colors"
              >
                重置筛选
              </button>
            </div>
          )}

          {/* 底部说明 */}
          {filteredProducts.length > 0 && (
            <div className="mt-12 pt-8 border-t border-slate-200">
              <div className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-xl p-6 md:p-8">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">
                      以上均为名辉家具真实交付案例
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      所有图片均来自实际客户家中安装完成后的实拍照片，非效果图、非渲染图。
                      我们提供免费上门量房、设计方案、报价服务，支持全武汉及周边地区上门安装。
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <a
                      href="/contact"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/20"
                    >
                      免费预约量房
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 图片查看模态框 */}
      {selectedProduct && (
        <ImageModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}
