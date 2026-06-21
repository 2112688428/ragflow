import { Link } from 'react-router-dom';
import { Ruler, Layers, Tag as TagIcon } from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import type { Product } from '@/data/products';
import { getProductCategoryLabel } from '@/types/product';
import { formatPrice } from '@/utils/formatters';
import { ROUTES } from '@/constants/routes';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link to={ROUTES.PRODUCT_DETAIL(product.id)}>
      <Card hover padding="none" className="overflow-hidden group">
        <div className={`h-56 relative overflow-hidden ${
          product.category === 'living-room' ? 'bg-gradient-to-br from-amber-50 to-orange-100' :
          product.category === 'beds' ? 'bg-gradient-to-br from-blue-50 to-indigo-100' :
          product.category === 'desks' ? 'bg-gradient-to-br from-emerald-50 to-teal-100' :
          product.category === 'cabinets' || product.category === 'wardrobes' ? 'bg-gradient-to-br from-slate-100 to-gray-200' :
          'bg-gradient-to-br from-rose-50 to-pink-100'
        }`}>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-6xl opacity-20">
              {product.category === 'living-room' ? '🛋️' :
               product.category === 'beds' ? '🛏️' :
               product.category === 'desks' ? '🪑' :
               (product.category === 'cabinets' || product.category === 'wardrobes') ? '🗄️' : '📦'}
            </span>
          </div>
          {product.price && (
            <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-accent-600">
              {formatPrice(product.price)}
            </div>
          )}
        </div>
        <div className="p-5">
          <Badge variant="primary" size="sm" className="mb-2">
            {getProductCategoryLabel(product.category)}
          </Badge>
          <h3 className="font-display font-semibold text-lg text-slate-900 mb-2 line-clamp-1 group-hover:text-primary-700 transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-slate-600 line-clamp-2 mb-3">{product.description}</p>
          <div className="space-y-1.5 pt-3 border-t border-slate-100">
            {product.material && (
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Layers size={12} />
                <span>{product.material}</span>
              </div>
            )}
            {product.dimensions && (
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Ruler size={12} />
                <span>{product.dimensions}</span>
              </div>
            )}
            <div className="flex flex-wrap gap-1 mt-2">
              {product.features.slice(0, 3).map((f) => (
                <span key={f} className="inline-flex items-center gap-0.5 text-xs text-slate-500">
                  <TagIcon size={10} />
                  {f}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
