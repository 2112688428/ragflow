import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  Shield,
  Leaf,
  Award,
  Sparkles,
  MessageSquare,
  BookOpen,
  Zap,
  Star,
  Users,
  Clock,
  CheckCircle2,
  ArrowUpRight,
  TrendingUp,
  Home as HomeIcon,
  Sofa,
  BedDouble,
  ChefHat,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { products, productCategories, type ProductCategory } from '@/data/products';
import { getFeaturedArticles, guideCategories } from '@/data/guides';
import { brandInfo } from '@/data/navigation';
import { ROUTES } from '@/constants/routes';

// 获取部分产品用于展示
const featuredProducts = products.slice(0, 8);
const featuredGuides = getFeaturedArticles().slice(0, 3);

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* ==================== Hero Section - 超炫酷设计 ==================== */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-slate-950 via-primary-950 to-slate-900 text-white overflow-hidden">
        {/* 动态背景 */}
        <div className="absolute inset-0">
          {/* 渐变光球 */}
          <div className="absolute top-1/4 -left-32 w-96 h-96 bg-gradient-to-r from-blue-600/30 to-cyan-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 -right-32 w-[500px] h-[500px] bg-gradient-to-l from-purple-600/25 to-pink-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-primary-500/10 to-transparent rounded-full blur-3xl" />

          {/* 网格背景 */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }}
          />

          {/* 浮动粒子效果（用CSS模拟） */}
          <div className="absolute top-20 left-[20%] w-2 h-2 bg-white/20 rounded-full animate-bounce" style={{ animationDuration: '3s', animationDelay: '0s' }} />
          <div className="absolute top-40 right-[30%] w-1.5 h-1.5 bg-accent-400/30 rounded-full animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }} />
          <div className="absolute bottom-32 left-[40%] w-2.5 h-2.5 bg-blue-400/20 rounded-full animate-bounce" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }} />
          <div className="absolute top-[60%] right-[15%] w-1.5 h-1.5 bg-purple-400/25 rounded-full animate-bounce" style={{ animationDuration: '4.5s', animationDelay: '2s' }} />
        </div>

        {/* 主内容 */}
        <div className="container mx-auto px-4 relative z-10 py-20 md:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* 左侧文字区 */}
            <div>
              {/* 标签 */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full text-sm mb-8 animate-fade-in">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span>全屋定制专家 · 实物交付</span>
                <ArrowUpRight size={14} className="opacity-60" />
              </div>

              {/* 主标题 */}
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] mb-6 animate-slide-up">
                让家变成
                <br />
                <span className="relative">
                  <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                    理想的样子
                  </span>
                  {/* 装饰下划线 */}
                  <svg className="absolute -bottom-2 left-0 w-full h-3 text-transparent" viewBox="0 0 200 12" fill="none">
                    <path d="M2 10C50 2 150 2 198 10" stroke="url(#gradient)" strokeWidth="3" strokeLinecap="round" />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#60a5fa" />
                        <stop offset="50%" stopColor="#a78bfa" />
                        <stop offset="100%" stopColor="#f472b6" />
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
              </h1>

              {/* 副标题 */}
              <p className="text-lg md:text-xl text-slate-300 leading-relaxed mb-10 max-w-xl animate-fade-in" style={{ animationDelay: '200ms' }}>
                名辉家具专注全屋定制17年，
                <br className="hidden sm:block" />
                从设计到安装一站式服务，让每一个家都独一无二。
              </p>

              {/* CTA按钮组 */}
              <div className="flex flex-wrap gap-4 mb-12 animate-fade-in" style={{ animationDelay: '400ms' }}>
                <Link to={ROUTES.PRODUCTS}>
                  <Button
                    variant="accent"
                    size="lg"
                    rightIcon={<ArrowRight size={18} />}
                    className="shadow-lg shadow-accent-500/30 hover:shadow-xl hover:shadow-accent-500/40 hover:-translate-y-0.5 transition-all"
                  >
                    浏览产品案例
                  </Button>
                </Link>
                <Link to={ROUTES.CHAT}>
                  <Button
                    variant="outline"
                    size="lg"
                    leftIcon={<Bot size={18} />}
                    className="border-white/20 text-white hover:bg-white/10 hover:border-white/30 backdrop-blur-sm"
                  >
                    AI 智能咨询
                  </Button>
                </Link>
              </div>

              {/* 统计数据 */}
              <div className="grid grid-cols-3 gap-6 max-w-md animate-fade-in" style={{ animationDelay: '600ms' }}>
                {[
                  { value: '17+', label: '年行业经验', icon: Clock },
                  { value: '10000+', label: '服务家庭', icon: Users },
                  { value: '98%', label: '客户好评', icon: Star },
                ].map((stat, idx) => (
                  <div key={idx}>
                    <div className="flex items-center gap-1.5 mb-1">
                      <stat.icon size={16} className="text-accent-400" />
                      <span className="text-2xl font-bold">{stat.value}</span>
                    </div>
                    <span className="text-xs text-slate-400">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 右侧产品展示卡片网格 */}
            <div className="hidden lg:block relative">
              <div className="grid grid-cols-2 gap-4">
                {/* 大图 */}
                <div className="col-span-2 row-span-2 relative group">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-800 border border-white/10 shadow-2xl">
                    <img
                      src={featuredProducts[0]?.image}
                      alt="名辉家具定制案例"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="text-white font-medium">真实交付案例</p>
                      <p className="text-white/70 text-sm">全屋定制 · 上门安装</p>
                    </div>
                  </div>
                </div>

                {/* 小图1 */}
                <div className="relative group">
                  <div className="aspect-square rounded-xl overflow-hidden bg-slate-800 border border-white/10 shadow-lg hover:border-accent-500/50 transition-colors">
                    <img
                      src={featuredProducts[1]?.image}
                      alt=""
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </div>

                {/* 小图2 */}
                <div className="relative group">
                  <div className="aspect-square rounded-xl overflow-hidden bg-slate-800 border border-white/10 shadow-lg hover:border-accent-500/50 transition-colors">
                    <img
                      src={featuredProducts[2]?.image}
                      alt=""
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>

              {/* 浮动标签 */}
              <div className="absolute -top-4 -right-4 px-4 py-2 bg-gradient-to-r from-accent-500 to-orange-500 rounded-full text-sm font-medium shadow-lg animate-bounce" style={{ animationDuration: '2s' }}>
                ⭐ 73+ 真实案例
              </div>
            </div>
          </div>
        </div>

        {/* 底部波浪分隔 */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path
              d="M0 50C240 90 480 10 720 50C960 90 1200 10 1440 50V100H0V50Z"
              fill="#f8fafc"
              className="animate-pulse"
              style={{ animationDuration: '4s' }}
            />
          </svg>
        </div>
      </section>

      {/* ==================== 产品分类快速导航 ==================== */}
      <section className="py-16 md:py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          {/* 标题区 */}
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                产品中心
              </h2>
              <p className="text-slate-500 text-lg">
                全屋定制实物交付，支持上门安装
              </p>
            </div>
            <Link
              to={ROUTES.PRODUCTS}
              className="mt-4 sm:mt-0 inline-flex items-center gap-2 text-primary-700 font-semibold hover:gap-3 transition-all group"
            >
              查看全部产品
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* 分类卡片 */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {productCategories.map((category) => {
              const count = products.filter((p) => p.category === category.key).length;
              return (
                <Link key={category.key} to={`${ROUTES.PRODUCTS}?category=${category.key}`}>
                  <Card hover className="text-center p-5 group cursor-pointer">
                    <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                      {category.icon}
                    </div>
                    <h3 className="font-semibold text-slate-800 text-sm mb-1 group-hover:text-primary-600 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-xs text-slate-400">{count}款产品</p>
                  </Card>
                </Link>
              );
            })}
          </div>

          {/* 产品预览图片墙 */}
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
            {featuredProducts.slice(0, 4).map((product, idx) => (
              <div
                key={product.id}
                className={`relative group rounded-xl overflow-hidden ${
                  idx === 0 ? 'md:col-span-2 md:row-span-2' : ''
                }`}
              >
                <div
                  className={`${
                    idx === 0 ? 'aspect-square md:aspect-auto md:h-full' : 'aspect-square'
                  } bg-slate-200`}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <p className="text-white font-medium text-sm line-clamp-2">{product.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 核心优势 ==================== */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-700 rounded-full text-sm font-medium mb-4">
              <TrendingUp size={16} />
              为什么选择名辉家具
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900 mb-3">
              十七年匠心沉淀
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
              我们不只是做家具，更是为您打造理想的生活方式
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Shield,
                title: '品质保证',
                desc: '严选E0级以上环保板材，每件产品经过30道质检工序',
                features: ['E0级环保', '5年质保', '终身维护'],
                color: 'from-blue-500 to-cyan-500',
                lightColor: 'bg-blue-50',
              },
              {
                icon: Leaf,
                title: '健康环保',
                desc: '采用无醛添加工艺，守护您和家人的呼吸健康',
                features: ['ENF级可选', '无甲醛添加', '通过国标检测'],
                color: 'from-emerald-500 to-teal-500',
                lightColor: 'bg-emerald-50',
              },
              {
                icon: Award,
                title: '设计领先',
                desc: '专业设计师团队，提供个性化全屋定制方案',
                features: ['免费设计', '3D效果图', '量身定制'],
                color: 'from-violet-500 to-purple-500',
                lightColor: 'bg-violet-50',
              },
              {
                icon: Bot,
                title: 'AI智能服务',
                desc: '基于本地知识库的AI助手，24小时解答您的疑问',
                features: ['即时响应', '专业问答', '无需等待'],
                color: 'from-rose-500 to-pink-500',
                lightColor: 'bg-rose-50',
              },
            ].map((feature, idx) => (
              <Card key={idx} hover className="group relative overflow-hidden">
                {/* 背景装饰 */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${feature.color} opacity-5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500`} />

                <div className="relative">
                  {/* 图标 */}
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mb-5 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}
                  >
                    <feature.icon size={28} />
                  </div>

                  {/* 标题和描述 */}
                  <h3 className="font-display text-xl font-semibold text-slate-900 mb-2 group-hover:text-primary-600 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4">{feature.desc}</p>

                  {/* 特性标签 */}
                  <div className="flex flex-wrap gap-2">
                    {feature.features.map((feat, fIdx) => (
                      <span
                        key={fIdx}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${feature.lightColor} text-slate-700`}
                      >
                        <CheckCircle2 size={12} className="text-green-500" />
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 家居指南推荐 ==================== */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                家居生活指南
              </h2>
              <p className="text-slate-500 text-lg">
                收录实用文章，帮您打造更舒适的家
              </p>
            </div>
            <Link
              to={ROUTES.NEWS}
              className="mt-4 sm:mt-0 inline-flex items-center gap-2 text-violet-700 font-semibold hover:gap-3 transition-all group"
            >
              浏览全部文章
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredGuides.map((guide) => {
              const category = guideCategories.find((c) => c.key === guide.category);
              return (
                <Link
                  key={guide.id}
                  to={`${ROUTES.NEWS}/${guide.id}`}
                  className="group block"
                >
                  <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 cursor-pointer">
                    {/* 封面 - 真实图片 */}
                    <div className="aspect-video bg-gradient-to-br from-slate-100 to-slate-200 relative overflow-hidden">
                      {guide.coverImage ? (
                        <img
                          src={guide.coverImage}
                          alt={guide.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                          }}
                        />
                      ) : null}
                      {/* 图片加载失败时的占位 */}
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <span className="text-6xl opacity-20 group-hover:scale-125 transition-transform duration-500">
                          {category?.icon}
                        </span>
                      </div>
                      <div className="absolute top-4 left-4">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-white bg-gradient-to-r ${category?.color}`}
                        >
                          {category?.icon}
                          {category?.name}
                        </span>
                      </div>
                      {guide.featured && (
                        <div className="absolute top-4 right-4">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-accent-500 text-white">
                            推荐
                          </span>
                        </div>
                      )}
                    </div>

                    {/* 内容 */}
                    <div className="p-5">
                      <h3 className="font-semibold text-slate-800 mb-2 line-clamp-2 group-hover:text-violet-600 transition-colors">
                        {guide.title}
                      </h3>
                      <p className="text-sm text-slate-500 line-clamp-2 mb-3">{guide.excerpt}</p>
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span>{guide.author}</span>
                        <span className="flex items-center gap-1">
                          <Clock size={12} />
                          {guide.readTime}分钟阅读
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== AI 智能服务入口 ==================== */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        {/* 背景 */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-violet-900">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* 标签 */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-sm mb-6">
              <Sparkles size={16} className="text-yellow-300" />
              <span>AI 驱动的智能服务</span>
            </div>

            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              有任何问题？问问AI
            </h2>
            <p className="text-lg text-purple-200 mb-10 max-w-2xl mx-auto">
              我们的AI助手已掌握100+条专业家具知识库内容，
              可以帮您解答选购、材质、保养、定制等各类问题
            </p>

            {/* 功能卡片 */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
              {[
                {
                  icon: MessageSquare,
                  title: '智能问答',
                  desc: '自然语言对话，即时获取专业建议',
                  path: ROUTES.CHAT,
                  gradient: 'from-blue-500 to-cyan-500',
                },
                {
                  icon: BookOpen,
                  title: '家居指南',
                  desc: '保养技巧、收纳方案、安装教程',
                  path: ROUTES.NEWS,
                  gradient: 'from-emerald-500 to-teal-500',
                },
                {
                  icon: Sparkles,
                  title: '知识库',
                  desc: '选购指南、材质科普、设计灵感',
                  path: ROUTES.KNOWLEDGE_BASE,
                  gradient: 'from-violet-500 to-purple-500',
                },
              ].map((item, idx) => (
                <Link key={idx} to={item.path}>
                  <Card
                    hover
                    className="text-center p-6 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/15 hover:border-white/30 group"
                  >
                    <div
                      className={`w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-white mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}
                    >
                      <item.icon size={24} />
                    </div>
                    <h3 className="font-semibold text-white text-lg mb-2">{item.title}</h3>
                    <p className="text-sm text-purple-200">{item.desc}</p>
                  </Card>
                </Link>
              ))}
            </div>

            {/* CTA按钮 */}
            <Link to={ROUTES.CHAT}>
              <Button
                size="lg"
                className="bg-white text-purple-900 hover:bg-gray-100 font-semibold shadow-xl shadow-black/20 hover:shadow-2xl hover:-translate-y-1 transition-all"
                leftIcon={<Bot size={20} />}
                rightIcon={<ArrowRight size={18} />}
              >
                立即体验AI助手
              </Button>
            </Link>

            {/* 提示文字 */}
            <p className="mt-6 text-sm text-purple-300/70">
              无需注册 · 即问即答 · 基于本地知识库 · 保护隐私安全
            </p>
          </div>
        </div>
      </section>

      {/* ==================== CTA 行动召唤 ==================== */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-primary-800 via-primary-700 to-primary-800 relative overflow-hidden">
        {/* 装饰 */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 border border-white rounded-full" />
          <div className="absolute bottom-10 right-10 w-60 h-60 border border-white rounded-full" />
          <div className="absolute top-1/2 left-1/3 w-20 h-20 border border-white rounded-full" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="max-w-3xl mx-auto">
            <HomeIcon size={48} className="mx-auto mb-6 text-accent-400" />
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              准备好打造理想的家了吗？
            </h2>
            <p className="text-lg md:text-xl text-primary-200 mb-10 leading-relaxed">
              联系我们获取免费上门测量、设计方案和报价
              <br />
              武汉市汉阳区江堤中路17号名辉家具欢迎您
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
              <Link to={ROUTES.CONTACT}>
                <Button
                  variant="accent"
                  size="lg"
                  className="shadow-lg shadow-accent-500/30 hover:shadow-xl"
                >
                  📞 免费预约量房
                </Button>
              </Link>
              <Link to={ROUTES.PRODUCTS}>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/30 text-white hover:bg-white/10 hover:text-white"
                >
                  🪑 浏览产品案例
                </Button>
              </Link>
            </div>

            {/* 联系方式 */}
            <div className="flex flex-wrap justify-center gap-6 text-sm text-primary-300">
              <span className="flex items-center gap-2">
                <strong>电话:</strong> {brandInfo.phone}
              </span>
              <span className="flex items-center gap-2">
                <strong>微信:</strong> {brandInfo.wechat}
              </span>
              <span className="flex items-center gap-2">
                <strong>抖音:</strong> {brandInfo.douyin}
              </span>
              <span className="flex items-center gap-2">
                <strong>地址:</strong> 武汉汉阳江堤中路17号
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
