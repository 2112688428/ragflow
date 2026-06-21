import { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Clock, BookOpen, ArrowRight } from 'lucide-react';
import Input from '@/components/ui/Input';
import {
  guideArticles,
  guideCategories,
  type GuideCategory,
  getArticlesByCategory,
  type GuideArticle,
} from '@/data/guides';
import { ROUTES } from '@/constants/routes';

// 文章卡片组件
function ArticleCard({ article }: { article: GuideArticle }) {
  const category = guideCategories.find((c) => c.key === article.category);

  return (
    <Link to={`${ROUTES.NEWS}/${article.id}`} className="group block">
    <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 h-full">
      {/* 封面图区域 */}
      <div className="aspect-[16/10] relative overflow-hidden bg-slate-100">
        {/* 真实封面图片 */}
        {article.coverImage ? (
          <img
            src={article.coverImage}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          /* 装饰图案（无图片时显示） */
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
            <span className="text-6xl opacity-20">{category?.icon}</span>
          </div>
        )}

        {/* 图片遮罩层 */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

        {/* 分类标签 */}
        <div className="absolute top-4 left-4">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-white bg-gradient-to-r shadow-lg ${category?.color}`}
          >
            {category?.icon}
            {category?.name}
          </span>
        </div>

        {/* 推荐标记 */}
        {article.featured && (
          <div className="absolute top-4 right-4">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-lg">
              ⭐ 推荐
            </span>
          </div>
        )}

        {/* 阅读时间 */}
        <div className="absolute bottom-4 right-4">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-black/50 text-white backdrop-blur-sm">
            <Clock size={12} />
            {article.readTime}分钟
          </span>
        </div>
      </div>

      {/* 内容区域 */}
      <div className="p-5">
        {/* 标题 */}
        <h3 className="font-semibold text-slate-800 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors leading-snug">
          {article.title}
        </h3>

        {/* 摘要 */}
        <p className="text-sm text-slate-500 line-clamp-3 mb-4 leading-relaxed">
          {article.excerpt}
        </p>

        {/* 底部信息 */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span>{article.author}</span>
            <span>·</span>
            <time dateTime={article.date}>
              {new Date(article.date).toLocaleDateString('zh-CN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
          </div>

          <span className="flex items-center gap-1 text-xs font-medium text-primary-600 opacity-0 group-hover:opacity-100 transition-opacity">
            阅读全文
            <ArrowRight size={14} />
          </span>
        </div>

        {/* 标签 */}
        {article.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {article.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-md text-xs bg-slate-100 text-slate-500"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
    </Link>
  );
}

export default function News() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<GuideCategory | 'all'>('all');

  // 从 URL 读取分类参数并同步
  useEffect(() => {
    const categoryParam = searchParams.get('category') as GuideCategory | null;
    if (categoryParam && ['tips', 'maintenance', 'tutorial', 'design'].includes(categoryParam)) {
      setActiveCategory(categoryParam);
    } else if (!searchParams.has('category')) {
      setActiveCategory('all');
    }
  }, [searchParams]);

  // 当分类改变时更新 URL
  const handleCategoryChange = (category: GuideCategory | 'all') => {
    setActiveCategory(category);
    if (category === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', category);
    }
    setSearchParams(searchParams, { replace: true });
  };

  // 筛选文章
  const filteredArticles = useMemo(() => {
    let result =
      activeCategory === 'all' ? guideArticles : getArticlesByCategory(activeCategory);

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (article) =>
          article.title.toLowerCase().includes(query) ||
          article.excerpt.toLowerCase().includes(query) ||
          article.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    return result;
  }, [activeCategory, searchQuery]);

  // 推荐文章（显示在顶部）
  const featuredArticles = useMemo(
    () => guideArticles.filter((a) => a.featured).slice(0, 3),
    []
  );

  return (
    <div>
      {/* Hero - 更有设计感 */}
      <section className="relative bg-gradient-to-br from-violet-900 via-purple-800 to-indigo-900 text-white py-20 md:py-28 overflow-hidden">
        {/* 装饰背景 */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            {/* 标签 */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm mb-6 border border-white/20">
              <BookOpen size={16} />
              <span>实用家居知识库</span>
            </div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              家居生活
              <span className="bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent"> 指南</span>
            </h1>

            <p className="text-lg md:text-xl text-purple-200 leading-relaxed max-w-2xl mx-auto mb-8">
              收录家具保养、收纳技巧、安装教程、设计灵感等实用内容，
              <br className="hidden md:block" />
              帮您打造更舒适的家
            </p>

            {/* 统计数据 */}
            <div className="flex justify-center gap-8 md:gap-12">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold">{guideArticles.length}+</div>
                <div className="text-sm text-purple-300 mt-1">实用文章</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold">{guideCategories.length}</div>
                <div className="text-sm text-purple-300 mt-1">内容分类</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold">100%</div>
                <div className="text-sm text-purple-300 mt-1">原创内容</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 内容区域 */}
      <section className="py-12 md:py-16 bg-slate-50 min-h-screen">
        <div className="container mx-auto px-4">

          {/* 推荐文章（仅在全部分类且无搜索时显示） */}
          {activeCategory === 'all' && !searchQuery && (
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <span>⭐</span> 编辑推荐
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredArticles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            </div>
          )}

          {/* 搜索和筛选 */}
          <div className="mb-8 space-y-6">
            {/* 搜索框 */}
            <div className="max-w-xl">
              <Input
                placeholder="搜索文章、标签或关键词..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                leftIcon={<Search size={18} />}
              />
            </div>

            {/* 分类选择器 - 卡片式 */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3">
              <button
                onClick={() => handleCategoryChange('all')}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl border-2 transition-all ${
                  activeCategory === 'all'
                    ? 'border-violet-500 bg-violet-50 text-violet-700'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:bg-slate-50'
                }`}
              >
                <span className="text-lg">📚</span>
                <span className="font-medium text-sm">全部</span>
                <span className="ml-auto text-xs opacity-60">{guideArticles.length}</span>
              </button>
              {guideCategories.map((category) => {
                const count = getArticlesByCategory(category.key).length;
                return (
                  <button
                    key={category.key}
                    onClick={() => handleCategoryChange(category.key)}
                    className={`flex items-center gap-2 px-4 py-3 rounded-xl border-2 transition-all ${
                      activeCategory === category.key
                        ? 'border-violet-500 bg-violet-50 text-violet-700'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:bg-slate-50'
                    }`}
                  >
                    <span className="text-lg">{category.icon}</span>
                    <span className="font-medium text-sm">{category.name}</span>
                    <span className="ml-auto text-xs opacity-60">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 当前分类标题和数量 */}
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-slate-800">
                  {activeCategory === 'all'
                    ? '全部文章'
                    : guideCategories.find((c) => c.key === activeCategory)?.name}
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  共找到{' '}
                  <span className="font-semibold text-violet-600">{filteredArticles.length}</span>{' '}
                  篇文章
                  {searchQuery && (
                    <span className="text-slate-400">
                      {' '}
                      (搜索: "{searchQuery}")
                    </span>
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* 文章列表 */}
          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            /* 空状态 */
            <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-200">
              <Search size={64} className="mx-auto text-slate-300 mb-4" />
              <h3 className="text-lg font-medium text-slate-600 mb-2">未找到匹配的文章</h3>
              <p className="text-sm text-slate-400 mb-6">
                尝试调整搜索关键词或选择其他分类
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  handleCategoryChange('all');
                }}
                className="px-6 py-2.5 bg-violet-600 text-white rounded-full text-sm font-medium hover:bg-violet-700 transition-colors"
              >
                重置筛选
              </button>
            </div>
          )}

          {/* 底部提示 */}
          {filteredArticles.length > 0 && (
            <div className="mt-12 pt-8 border-t border-slate-200">
              <div className="bg-gradient-to-r from-violet-50 to-purple-50 rounded-xl p-6 md:p-8">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">
                      💡 文章持续更新中
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      我们会定期分享更多实用的家具保养技巧、收纳方案、安装教程和设计灵感。
                      如果有想了解的话题，欢迎在智能问答中告诉我们！
                    </p>
                  </div>
                  <a
                    href="/chat"
                    className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-violet-600 text-white rounded-lg font-medium hover:bg-violet-700 transition-colors shadow-lg shadow-violet-600/20"
                  >
                    <BookOpen size={18} />
                    去提问
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
