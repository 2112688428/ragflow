import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Check, Ruler, Layers, Tag as TagIcon, ShoppingCart, MessageCircle } from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';
import ProductCard from '@/components/shared/ProductCard';
import MarkdownRenderer from '@/components/ai/chat/MarkdownRenderer';
import { products } from '@/data/products';
import { getProductCategoryLabel } from '@/types/product';
import { formatPrice } from '@/utils/formatters';
import { ROUTES } from '@/constants/routes';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-display font-bold text-slate-900 mb-2">产品不存在</h2>
          <p className="text-slate-500 mb-6">抱歉，您访问的产品可能已下架或不存在。</p>
          <Link to={ROUTES.PRODUCTS}>
            <Button>返回产品列表</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Get related products (same category)
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div>
      {/* Breadcrumb-like header */}
      <section className="bg-gradient-to-br from-primary-900 to-primary-800 text-white py-12">
        <div className="container mx-auto px-4">
          <Link to={ROUTES.PRODUCTS} className="inline-flex items-center gap-1 text-primary-300 hover:text-white text-sm mb-4 transition-colors">
            <ArrowLeft size={16} />
            返回产品列表
          </Link>
          <Badge variant="primary" className="mb-3">{getProductCategoryLabel(product.category)}</Badge>
          <h1 className="font-display text-3xl md:text-4xl font-bold max-w-3xl">{product.name}</h1>
          {product.price && (
            <p className="text-2xl font-bold text-accent-400 mt-3">{formatPrice(product.price)}</p>
          )}
        </div>
      </section>

      {/* Product Detail */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {/* Image Area */}
            <div className="space-y-4">
              <div className={`aspect-[4/3] rounded-2xl overflow-hidden ${
                product.category === 'living-room' ? 'bg-gradient-to-br from-amber-50 to-orange-100' :
                product.category === 'beds' ? 'bg-gradient-to-br from-blue-50 to-indigo-100' :
                product.category === 'desks' ? 'bg-gradient-to-br from-emerald-50 to-teal-100' :
                (product.category === 'cabinets' || product.category === 'wardrobes') ? 'bg-gradient-to-br from-slate-100 to-gray-200' :
                'bg-gradient-to-br from-rose-50 to-pink-100'
              }`}>
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-8xl opacity-20">
                    {product.category === 'living-room' ? '🛋️' :
                     product.category === 'beds' ? '🛏️' :
                     product.category === 'desks' ? '🪑' :
                     (product.category === 'cabinets' || product.category === 'wardrobes') ? '🗄️' : '📦'}
                  </span>
                </div>
              </div>
              {/* Thumbnail placeholders */}
              <div className="flex gap-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className={`w-20 h-20 rounded-lg flex-shrink-0 cursor-pointer border-2 ${i === 1 ? 'border-primary-500' : 'border-transparent'} ${
                    product.category === 'living-room' ? 'bg-amber-50' :
                    product.category === 'beds' ? 'bg-blue-50' :
                    'bg-slate-100'
                  }`} />
                ))}
              </div>
            </div>

            {/* Info Area */}
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-xl font-semibold text-slate-900 mb-2">产品简介</h2>
                <p className="text-slate-600 leading-relaxed">{product.description}</p>
              </div>

              {/* Specs */}
              {(product.material || product.dimensions) && (
                <Card padding="sm">
                  <h3 className="font-semibold text-slate-900 mb-3">规格参数</h3>
                  <dl className="space-y-3">
                    {product.material && (
                      <div className="flex items-center gap-3 text-sm">
                        <Layers size={16} className="text-slate-400" />
                        <dt className="text-slate-500 w-16 shrink-0">材质</dt>
                        <dd className="text-slate-800 font-medium">{product.material}</dd>
                      </div>
                    )}
                    {product.dimensions && (
                      <div className="flex items-center gap-3 text-sm">
                        <Ruler size={16} className="text-slate-400" />
                        <dt className="text-slate-500 w-16 shrink-0">尺寸</dt>
                        <dd className="text-slate-800 font-medium">{product.dimensions}</dd>
                      </div>
                    )}
                  </dl>
                </Card>
              )}

              {/* Features */}
              <div>
                <h3 className="font-semibold text-slate-900 mb-3">核心特点</h3>
                <ul className="space-y-2">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-slate-700">
                      <Check size={14} className="text-emerald-500 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Use Cases */}
              {product.useCases.length > 0 && (
                <div>
                  <h3 className="font-semibold text-slate-900 mb-3">适用场景</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.useCases.map((useCase) => (
                      <span key={useCase} className="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-100 text-slate-700 text-xs rounded-full">
                        <TagIcon size={11} />
                        {useCase}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA Buttons */}
              <div className="flex gap-3 pt-4">
                <Button variant="accent" size="lg" leftIcon={<ShoppingCart size={18} />}>
                  立即咨询
                </Button>
                <Button variant="outline" size="lg" leftIcon={<MessageCircle size={18} />}>
                  在线留言
                </Button>
              </div>
            </div>
          </div>

          {/* Detailed Description */}
          {product.detailedDescription && (
            <div className="mt-16 max-w-3xl mx-auto">
              <h2 className="font-display text-2xl font-bold text-slate-900 mb-6">详细介绍</h2>
              <Card>
                <MarkdownRenderer content={product.detailedDescription} />
              </Card>
            </div>
          )}
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-12 md:py-16 bg-slate-50">
          <div className="container mx-auto px-4">
            <h2 className="font-display text-2xl font-bold text-slate-900 mb-6">相关推荐</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((rp) => (
                <ProductCard key={rp.id} product={rp} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
