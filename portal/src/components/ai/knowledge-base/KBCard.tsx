import { Link } from 'react-router-dom';
import { FileText, Tag } from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import type { KnowledgeBase } from '@/types/knowledgeBase';
import { formatNumber, formatDate } from '@/utils/formatters';
import { ROUTES } from '@/constants/routes';

interface KBCardProps {
  kb: KnowledgeBase;
}

const tagColors = ['primary', 'info', 'success', 'warning'] as const;

export default function KBCard({ kb }: KBCardProps) {
  return (
    <Link to={ROUTES.KNOWLEDGE_BASE_DETAIL(kb.id)}>
      <Card hover padding="none" className="overflow-hidden group">
        {/* Cover */}
        <div className="h-40 relative overflow-hidden bg-gradient-to-br from-ai-100 to-primary-100">
          <div className="absolute inset-0 flex items-center justify-center">
            <FileText size={48} className="text-ai-300" />
          </div>
          <div className="absolute top-3 right-3">
            <Badge variant={kb.is_public ? 'success' : 'default'} size="sm">
              {kb.is_public ? '公开' : '私有'}
            </Badge>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="font-display font-semibold text-slate-900 mb-2 line-clamp-1 group-hover:text-ai-700 transition-colors">
            {kb.name}
          </h3>
          <p className="text-sm text-slate-600 line-clamp-2 mb-4">{kb.description}</p>

          {/* Stats */}
          <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
            <span className="flex items-center gap-1">
              <FileText size={12} />
              {formatNumber(kb.document_count)} 文档
            </span>
            <span>{formatNumber(kb.chunk_count)} 分块</span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100">
            {kb.tags.map((tag, idx) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 text-xs text-slate-500"
              >
                <Tag size={10} />
                {tag}
              </span>
            ))}
          </div>

          {/* Update Time */}
          <p className="text-xs text-slate-400 mt-3">
            更新于 {formatDate(kb.updated_at)}
          </p>
        </div>
      </Card>
    </Link>
  );
}
