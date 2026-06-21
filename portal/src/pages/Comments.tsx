import { useState, useMemo } from 'react';
import {
  Star,
  ThumbsUp,
  MessageCircle,
  Send,
  MapPin,
  Filter,
  Search,
} from 'lucide-react';
import { cn } from '@/utils';
import { wuhanComments } from '@/data/wuhanComments';

// 武汉13个区+开发区
const WUHAN_DISTRICTS = [
  { id: 'all', name: '全部区域' },
  { id: 'jiangan', name: '江岸区' },
  { id: 'jianghan', name: '江汉区' },
  { id: 'qiaokou', name: '硚口区' },
  { id: 'hanyang', name: '汉阳区' },
  { id: 'wuchang', name: '武昌区' },
  { id: 'qingshan', name: '青山区' },
  { id: 'hongshan', name: '洪山区' },
  { id: 'dongxihu', name: '东西湖区' },
  { id: 'hannan', name: '汉南区' },
  { id: 'caidian', name: '蔡甸区' },
  { id: 'jiangxia', name: '江夏区' },
  { id: 'huangpi', name: '黄陂区' },
  { id: 'xinzhou', name: '新洲区' },
];

const RATINGS = [5, 4, 3, 2, 1];

export default function CommentsPage() {
  const [selectedDistrict, setSelectedDistrict] = useState('all');
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showWriteForm, setShowWriteForm] = useState(false);
  const [newComment, setNewComment] = useState({ content: '', rating: 5, district: 'wuchang', userName: '' });
  const [localComments, setLocalComments] = useState(wuhanComments);

  // 过滤评论
  const filteredComments = useMemo(() => {
    return localComments.filter((c) => {
      if (selectedDistrict !== 'all' && c.district !== selectedDistrict) return false;
      if (selectedRating !== null && c.rating < selectedRating) return false;
      if (searchQuery && !c.content.includes(searchQuery) && !c.userName.includes(searchQuery)) return false;
      return true;
    });
  }, [selectedDistrict, selectedRating, searchQuery, localComments]);

  // 统计
  const stats = useMemo(() => {
    const total = localComments.length;
    const avgRating = localComments.reduce((s, c) => s + c.rating, 0) / total;
    const distStats: Record<string, number> = {};
    localComments.forEach((c) => { distStats[c.district] = (distStats[c.district] || 0) + 1; });
    return { total, avgRating: avgRating.toFixed(1), distStats };
  }, [localComments]);

  // 提交评论
  const handleSubmit = () => {
    if (!newComment.content.trim() || !newComment.userName.trim()) return;
    setLocalComments([
      {
        id: `comment-${Date.now()}`,
        userName: newComment.userName,
        district: newComment.district,
        rating: newComment.rating,
        content: newComment.content,
        likes: 0,
        replies: [],
        createdAt: new Date().toISOString(),
        isVerified: true,
        product: '',
      },
      ...localComments,
    ]);
    setShowWriteForm(false);
    setNewComment({ content: '', rating: 5, district: 'wuchang', userName: '' });
  };

  const handleLike = (id: string) => {
    setLocalComments(localComments.map(c => c.id === id ? { ...c, likes: c.likes + 1 } : c));
  };

  const getDistrictName = (id: string) => WUHAN_DISTRICTS.find(d => d.id === id)?.name || id;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-primary-800 via-primary-700 to-ai-800 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur rounded-full text-sm mb-4">
            <MapPin size={16} /> 武汉客户真实评价
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-3">客户评价中心</h1>
          <p className="text-white/80 max-w-xl mx-auto">
            来自武汉13个区的真实客户反馈，累计{stats.total}条评价，平均评分{stats.avgRating}星
          </p>

          {/* 总体评分卡片 */}
          <div className="flex justify-center gap-8 mt-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-amber-400">{stats.avgRating}</div>
              <div className="flex justify-center mt-1">{[1,2,3,4,5].map(s => (
                <Star key={s} size={18} className={cn(s <= Math.round(Number(stats.avgRating)) ? 'fill-amber-400 text-amber-400' : 'fill-white/20 text-white/20')} />
              ))}</div>
              <div className="text-sm text-white/60 mt-1">综合评分</div>
            </div>
            <div className="text-left space-y-1.5 self-center">
              {[5,4,3,2,1].map(star => {
                const count = localComments.filter(c => c.rating === star).length;
                const pct = stats.total > 0 ? (count / stats.total * 100).toFixed(0) : 0;
                return (
                  <div key={star} className="flex items-center gap-2 text-sm">
                    <span className="w-6 text-white/60">{star}星</span>
                    <div className="w-32 h-2 bg-white/20 rounded-full overflow-hidden"><div className="h-full bg-amber-400 rounded-full" style={{ width: `${pct}%` }} /></div>
                    <span className="w-8 text-white/60">{pct}%</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 内容区 */}
      <div className="container mx-auto px-4 py-10 max-w-6xl">
        {/* 筛选栏 */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4 mb-6 flex flex-wrap items-center gap-4">
          {/* 区域筛选 */}
          <div className="flex items-center gap-2">
            <Filter size={16} className="text-slate-400" />
            <span className="text-sm text-slate-500 font-medium">区域：</span>
            <select value={selectedDistrict} onChange={e => setSelectedDistrict(e.target.value)}
              className="px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-primary-400">
              {WUHAN_DISTRICTS.map(d => (<option key={d.id} value={d.id}>{d.name}</option>))}
            </select>
          </div>

          {/* 评分筛选 */}
          <div className="flex items-center gap-2">
            <Star size={16} className="text-amber-400" />
            <span className="text-sm text-slate-500 font-medium">评分：</span>
            <select value={selectedRating || ''} onChange={e => setSelectedRating(e.target.value ? Number(e.target.value) : null)}
              className="px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-primary-400">
              <option value="">不限</option>
              {RATINGS.map(r => (<option key={r} value={r}>{r}星及以上</option>))}
            </select>
          </div>

          {/* 搜索 */}
          <div className="flex items-center gap-2 ml-auto flex-1 min-w-[200px]">
            <Search size={16} className="text-slate-400 absolute ml-3" />
            <input type="text" placeholder="搜索评价内容或用户名..." value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-primary-400" />
          </div>

          {/* 写评价按钮 */}
          <button onClick={() => setShowWriteForm(true)}
            className="px-4 py-1.5 text-sm font-medium text-white bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg hover:from-primary-700 hover:to-primary-800 transition-all shadow-md whitespace-nowrap">
            <Send size={14} className="inline mr-1" /> 发表评价
          </button>
        </div>

        {/* 区域统计 */}
        <div className="grid grid-cols-4 md:grid-cols-7 lg:grid-cols-14 gap-2 mb-6">
          {WUHAN_DISTRICTS.slice(1).map(d => (
            <button key={d.id}
              onClick={() => setSelectedDistrict(selectedDistrict === d.id ? 'all' : d.id)}
              className={cn('px-2 py-1.5 text-xs rounded-lg text-center transition-colors',
                selectedDistrict === d.id ? 'bg-primary-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200')}>
              <div>{d.name}</div>
              <div className="font-medium">{stats.distStats[d.id] || 0}</div>
            </button>
          ))}
        </div>

        {/* 写评价表单 */}
        {showWriteForm && (
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 mb-6 animate-fade-in">
            <h3 className="font-semibold text-lg text-slate-900 mb-4">发表您的评价</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="您的姓名" value={newComment.userName}
                  onChange={e => setNewComment({ ...newComment, userName: e.target.value })}
                  className="px-4 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-primary-400" />
                <select value={newComment.district} onChange={e => setNewComment({ ...newComment, district: e.target.value })}
                  className="px-4 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-primary-400">
                  {WUHAN_DISTRICTS.slice(1).map(d => (<option key={d.id} value={d.id}>{d.name}</option>))}
                </select>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-600">评分：</span>
                {RATINGS.reverse().map(r => (
                  <button key={r} type="button"
                    onClick={() => setNewComment({ ...newComment, rating: r })}
                    className="transition-transform hover:scale-110">
                    <Star size={24} className={cn(r <= newComment.rating ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200')} />
                  </button>
                )).reverse()}
                <span className="ml-2 text-sm text-amber-500 font-medium">{newComment.rating}星</span>
              </div>
              <textarea rows={4} placeholder="分享您在名辉家具的购物体验..." value={newComment.content}
                onChange={e => setNewComment({ ...newComment, content: e.target.value })}
                className="w-full px-4 py-3 text-sm border border-slate-200 rounded-lg resize-none focus:outline-none focus:border-primary-400" />
              <div className="flex justify-end gap-3">
                <button onClick={() => setShowWriteForm(false)} className="px-5 py-2 text-sm text-slate-500 hover:text-slate-700">取消</button>
                <button onClick={handleSubmit} disabled={!newComment.content.trim() || !newComment.userName.trim()}
                  className="px-6 py-2 text-sm font-medium text-white bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg hover:from-primary-700 disabled:opacity-50">
                  发布评价
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 评论列表 */}
        <div className="space-y-4">
          {filteredComments.map(comment => (
            <article key={comment.id} className="bg-white rounded-xl shadow-sm border border-slate-100 p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                {/* 头像 */}
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary-100 to-ai-100 flex items-center justify-center text-primary-700 font-bold text-lg flex-shrink-0">
                  {comment.userName.charAt(0)}
                </div>
                {/* 内容 */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-slate-800">{comment.userName}</span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-50 text-blue-600 text-xs rounded-full">
                      <MapPin size={10} /> {getDistrictName(comment.district)}
                    </span>
                    {comment.isVerified && <span className="px-2 py-0.5 bg-green-50 text-green-600 text-xs rounded-full">已购买</span>}
                    <span className="text-xs text-slate-400 ml-auto">{new Date(comment.createdAt).toLocaleDateString('zh-CN')}</span>
                  </div>
                  {/* 评分 */}
                  <div className="flex items-center gap-0.5 mt-1">
                    {[1,2,3,4,5].map(s => (<Star key={s} size={14} className={cn(s <= comment.rating ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200')} />))}
                  </div>
                  {/* 内容 */}
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{comment.content}</p>
                  {/* 操作 */}
                  <div className="flex items-center gap-4 mt-3 pt-3 border-t border-slate-50">
                    <button onClick={() => handleLike(comment.id)} className="flex items-center gap-1 text-sm text-slate-400 hover:text-red-500 transition-colors">
                      <ThumbsUp size={14} /> <span>{comment.likes > 0 ? comment.likes : '点赞'}</span>
                    </button>
                    {comment.replies.length > 0 && (
                      <span className="flex items-center gap-1 text-sm text-slate-400">
                        <MessageCircle size={14} /> {comment.replies.length}条回复
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredComments.length === 0 && (
          <div className="text-center py-16 bg-white rounded-xl border border-slate-100">
            <MessageCircle size={48} className="mx-auto text-slate-200 mb-4" />
            <p className="text-slate-400">暂无符合条件的评价</p>
          </div>
        )}

        {/* 底部统计 */}
        <div className="mt-8 text-center text-sm text-slate-400">
          共显示 {filteredComments.length} 条评价（共 {stats.total} 条）
        </div>
      </div>
    </div>
  );
}
