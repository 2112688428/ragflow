import { Link } from 'react-router-dom';
import { Calendar, Tag } from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import type { News } from '@/types';
import { formatDate } from '@/utils/formatters';
import { getNewsCategoryLabel } from '@/types/news';
import { ROUTES } from '@/constants/routes';

interface NewsCardProps {
  news: News;
  variant?: 'default' | 'horizontal' | 'compact';
}

const categoryColors: Record<News['category'], 'primary' | 'info' | 'warning'> = {
  company: 'primary',
  industry: 'info',
  announcement: 'warning',
};

export default function NewsCard({ news, variant = 'default' }: NewsCardProps) {
  if (variant === 'horizontal') {
    return (
      <Link to={ROUTES.NEWS_DETAIL(news.id)}>
        <Card hover className="flex flex-col sm:flex-row gap-5 p-0 overflow-hidden">
          <div className="w-full sm:w-64 h-48 sm:h-auto bg-gradient-to-br from-primary-100 to-primary-200 flex-shrink-0" />
          <div className="p-5 flex-1 flex flex-col justify-center">
            <Badge variant={categoryColors[news.category]} size="sm" className="w-fit mb-2">
              {getNewsCategoryLabel(news.category)}
            </Badge>
            <h3 className="text-lg font-display font-semibold text-slate-900 line-clamp-2 mb-2">
              {news.title}
            </h3>
            <p className="text-slate-600 text-sm line-clamp-2">{news.summary}</p>
            <div className="flex items-center gap-4 mt-3 text-xs text-slate-400">
              <span className="flex items-center gap-1">
                <Calendar size={12} />
                {formatDate(news.publishDate)}
              </span>
              <span className="flex items-center gap-1">
                <Tag size={12} />
                {news.author}
              </span>
            </div>
          </div>
        </Card>
      </Link>
    );
  }

  if (variant === 'compact') {
    return (
      <Link to={ROUTES.NEWS_DETAIL(news.id)} className="group block py-3 border-b border-slate-100 last:border-0">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-medium text-slate-800 group-hover:text-primary-700 transition-colors line-clamp-1">
              {news.title}
            </h4>
            <p className="text-xs text-slate-400 mt-1">{formatDate(news.publishDate)}</p>
          </div>
          <Badge variant={categoryColors[news.category]} size="sm">
            {getNewsCategoryLabel(news.category)}
          </Badge>
        </div>
      </Link>
    );
  }

  return (
    <Link to={ROUTES.NEWS_DETAIL(news.id)}>
      <Card hover padding="none" className="overflow-hidden group">
        <div className="h-48 bg-gradient-to-br from-primary-100 to-accent-100 relative overflow-hidden">
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
        </div>
        <div className="p-5">
          <Badge variant={categoryColors[news.category]} size="sm" className="mb-2">
            {getNewsCategoryLabel(news.category)}
          </Badge>
          <h3 className="font-display font-semibold text-slate-900 line-clamp-2 mb-2 group-hover:text-primary-700 transition-colors">
            {news.title}
          </h3>
          <p className="text-sm text-slate-600 line-clamp-2">{news.summary}</p>
          <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
            <span className="text-xs text-slate-400 flex items-center gap-1">
              <Calendar size={12} />
              {formatDate(news.publishDate)}
            </span>
            <div className="flex gap-1.5">
              {news.tags.slice(0, 2).map((tag) => (
                <span key={tag} className="text-xs text-slate-500 bg-slate-50 px-2 py-0.5 rounded">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
