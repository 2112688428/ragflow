import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Tag, Share2 } from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import MarkdownRenderer from '@/components/ai/chat/MarkdownRenderer';
import CommentSection from '@/components/CommentSection';
import { guideArticles, guideCategories, type GuideArticle, type GuideCategory } from '@/data/guides';
import { formatDate } from '@/utils/formatters';
import { ROUTES } from '@/constants/routes';

// 分类颜色映射
const categoryColorMap: Record<GuideCategory, 'primary' | 'info' | 'warning' | 'success'> = {
  tips: 'warning',
  maintenance: 'info',
  tutorial: 'primary',
  design: 'success',
};

export default function NewsDetail() {
  const { id } = useParams<{ id: string }>();
  const article = guideArticles.find((a) => a.id === id);

  if (!article) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-display font-bold text-slate-900 mb-2">文章不存在</h2>
          <p className="text-slate-500 mb-6">抱歉，您访问的文章可能已被删除或不存在。</p>
          <Link to={ROUTES.NEWS}>
            <Button>返回文章列表</Button>
          </Link>
        </div>
      </div>
    );
  }

  const category = guideCategories.find((c) => c.key === article.category);
  
  // 获取相关文章（同分类或标签相关）
  const relatedArticles = guideArticles
    .filter((a) => a.id !== article.id && (
      a.category === article.category || 
      a.tags.some(t => article.tags.includes(t))
    ))
    .slice(0, 3);

  return (
    <div>
      {/* Breadcrumb-like header */}
      <section className="bg-gradient-to-br from-violet-900 via-purple-800 to-indigo-900 text-white py-12">
        <div className="container mx-auto px-4">
          <Link to={ROUTES.NEWS} className="inline-flex items-center gap-1 text-purple-300 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft size={16} />
            返回家居指南
          </Link>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-white bg-gradient-to-r mb-3 {category?.color || 'from-gray-400 to-gray-500'}">
            {category?.icon}
            {category?.name}
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold max-w-3xl leading-tight">
            {article.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-purple-300">
            <span className="flex items-center gap-1.5">
              <Calendar size={14} />
              {new Date(article.date).toLocaleDateString('zh-CN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
            <span className="flex items-center gap-1.5">
              <User size={14} />
              {article.author}
            </span>
            <span className="flex items-center gap-1.5">
              📖 约{article.readTime}分钟阅读
            </span>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {/* Cover Image - 精美大图 */}
            <div className="w-full aspect-video rounded-2xl overflow-hidden mb-8 shadow-lg">
              {article.coverImage ? (
                <img
                  src={article.coverImage}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-violet-100 to-purple-200 flex items-center justify-center">
                  <span className="text-6xl opacity-20">{category?.icon}</span>
                </div>
              )}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {article.tags.map((tag) => (
                <span key={tag} className="inline-flex items-center gap-1 px-3 py-1 bg-slate-100 text-slate-600 text-xs rounded-full">
                  <Tag size={10} />
                  {tag}
                </span>
              ))}
            </div>

            {/* Content */}
            <div className="prose prose-slate prose-lg max-w-none">
              <MarkdownRenderer content={article.content} />
            </div>

            {/* Share & Actions */}
            <div className="flex items-center justify-between mt-12 pt-8 border-t border-slate-200">
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-4 py-2 text-sm text-slate-600 hover:text-violet-700 hover:bg-violet-50 rounded-lg transition-colors">
                  <Share2 size={16} />
                  分享文章
                </button>
              </div>
              <Link to={ROUTES.NEWS}>
                <Button variant="outline" size="sm">
                  返回文章列表
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="py-12 md:py-16 bg-slate-50">
          <div className="container mx-auto px-4">
            <h2 className="font-display text-2xl font-bold text-slate-900 mb-6">相关推荐</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((ra) => {
                const raCategory = guideCategories.find((c) => c.key === ra.category);
                return (
                  <Link key={ra.id} to={`${ROUTES.NEWS}/${ra.id}`} className="group block">
                    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                      {/* 相关文章封面图 */}
                      <div className="h-40 bg-gradient-to-br from-slate-100 to-slate-200 relative overflow-hidden">
                        {ra.coverImage ? (
                          <img
                            src={ra.coverImage}
                            alt={ra.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            loading="lazy"
                            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                          />
                        ) : null}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                          <span className="text-4xl opacity-15">{raCategory?.icon}</span>
                        </div>
                      </div>
                      <div className="p-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium text-white bg-gradient-to-r ${raCategory?.color || 'from-gray-400 to-gray-500'} mb-2`}
                        >
                          {raCategory?.icon}
                          {raCategory?.name}
                        </span>
                        <h3 className="font-medium text-slate-900 line-clamp-2 group-hover:text-violet-700 transition-colors">
                          {ra.title}
                        </h3>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 用户评论区域 */}
      <CommentSection targetType="article" targetId={article.id} title="读者评价" />
    </div>
  );
}
