import { useState } from 'react';
import {
  Star,
  ThumbsUp,
  MessageCircle,
  Send,
  Image as ImageIcon,
  ChevronDown,
  ChevronUp,
  CheckCircle,
} from 'lucide-react';
import { cn } from '@/utils';
import { useCommentStore, type Comment, type Reply } from '@/data/comments';

interface CommentSectionProps {
  targetType: 'article' | 'product';
  targetId: string;
  title?: string;
}

// 星级评分组件
function StarRating({ rating, size = 'sm', interactive = false, onChange }: {
  rating: number;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  onChange?: (rating: number) => void;
}) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={!interactive}
          onClick={() => interactive && onChange?.(star)}
          className={cn(
            'transition-colors',
            interactive && 'hover:scale-110 cursor-pointer'
          )}
        >
          <Star
            className={cn(
              sizeClasses[size],
              star <= rating
                ? 'fill-amber-400 text-amber-400'
                : 'fill-slate-200 text-slate-200'
            )}
          />
        </button>
      ))}
    </div>
  );
}

// 单条评论组件
function CommentItem({ comment, onReply, onLike }: {
  comment: Comment;
  onReply: (commentId: string) => void;
  onLike: (commentId: string) => void;
}) {
  const [showReplies, setShowReplies] = useState(false);
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [replyContent, setReplyContent] = useState('');

  const handleReplySubmit = () => {
    if (!replyContent.trim()) return;
    onReply(comment.id);
    setReplyContent('');
    setShowReplyForm(false);
  };

  return (
    <div className="py-5 border-b border-slate-100 last:border-b-0">
      {/* 评论头部 */}
      <div className="flex items-start gap-3">
        {/* 用户头像 */}
        <img
          src={comment.userAvatar}
          alt={comment.userName}
          className="w-10 h-10 rounded-full bg-slate-100 flex-shrink-0"
        />

        {/* 评论内容区 */}
        <div className="flex-1 min-w-0">
          {/* 用户信息 */}
          <div className="flex items-center gap-2 mb-1">
            <span className="font-medium text-sm text-slate-800">{comment.userName}</span>
            {comment.isVerified && (
              <span className="inline-flex items-center gap-1 text-xs text-green-600" title="已购买">
                <CheckCircle className="w-4 h-4 text-green-500" />
                已购
              </span>
            )}
            <span className="text-xs text-slate-400">
              {new Date(comment.createdAt).toLocaleDateString('zh-CN')}
            </span>
          </div>

          {/* 评分 */}
          <div className="mb-2">
            <StarRating rating={comment.rating} size="sm" />
          </div>

          {/* 评论内容 */}
          <p className="text-sm text-slate-600 leading-relaxed mb-3">
            {comment.content}
          </p>

          {/* 评论图片 */}
          {comment.images && comment.images.length > 0 && (
            <div className="flex gap-2 mb-3 flex-wrap">
              {comment.images.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`评论图片${idx + 1}`}
                  className="w-24 h-24 rounded-lg object-cover cursor-pointer hover:opacity-90 transition-opacity"
                />
              ))}
            </div>
          )}

          {/* 操作按钮 */}
          <div className="flex items-center gap-4 text-sm text-slate-400">
            <button
              onClick={() => onLike(comment.id)}
              className="flex items-center gap-1 hover:text-red-500 transition-colors"
            >
              <ThumbsUp size={14} />
              <span>{comment.likes || ''}</span>
            </button>
            
            {comment.replies.length > 0 && (
              <button
                onClick={() => setShowReplies(!showReplies)}
                className="flex items-center gap-1 hover:text-primary-600 transition-colors"
              >
                <MessageCircle size={14} />
                <span>回复 ({comment.replies.length})</span>
                {showReplies ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>
            )}

            <button
              onClick={() => setShowReplyForm(!showReplyForm)}
              className="hover:text-primary-600 transition-colors"
            >
              回复
            </button>
          </div>

          {/* 回复表单 */}
          {showReplyForm && (
            <div className="mt-3 p-3 bg-slate-50 rounded-lg">
              <textarea
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                placeholder="写下你的回复..."
                rows={2}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg resize-none focus:outline-none focus:border-primary-400"
              />
              <div className="flex justify-end mt-2 gap-2">
                <button
                  onClick={() => setShowReplyForm(false)}
                  className="px-3 py-1.5 text-sm text-slate-500 hover:text-slate-700"
                >
                  取消
                </button>
                <button
                  onClick={handleReplySubmit}
                  disabled={!replyContent.trim()}
                  className="flex items-center gap-1 px-3 py-1.5 text-sm text-white bg-primary-600 rounded-lg hover:bg-primary-700 disabled:opacity-50"
                >
                  <Send size={14} />
                  发送
                </button>
              </div>
            </div>
          )}

          {/* 回复列表 */}
          {showReplies && comment.replies.length > 0 && (
            <div className="mt-3 space-y-3 pl-3 border-l-2 border-slate-100">
              {comment.replies.map((reply) => (
                <ReplyItem key={reply.id} reply={reply} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// 回复项组件
function ReplyItem({ reply }: { reply: Reply }) {
  return (
    <div className="flex items-start gap-2">
      <img
        src={reply.userAvatar}
        alt={reply.userName}
        className="w-8 h-8 rounded-full bg-slate-100 flex-shrink-0"
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className={cn(
            'font-medium text-xs',
            reply.isOfficial ? 'text-primary-600' : 'text-slate-700'
          )}>
            {reply.userName}
          </span>
          {reply.isOfficial && (
            <span className="px-1.5 py-0.5 text-[10px] bg-primary-100 text-primary-600 rounded">
              官方
            </span>
          )}
          <span className="text-xs text-slate-400">
            {new Date(reply.createdAt).toLocaleDateString('zh-CN')}
          </span>
        </div>
        <p className="text-sm text-slate-600">{reply.content}</p>
      </div>
    </div>
  );
}

// 写评论表单
function WriteCommentForm({ onSubmit }: { onSubmit: (content: string, rating: number) => void }) {
  const [content, setContent] = useState('');
  const [rating, setRating] = useState(5);
  const [images, setImages] = useState<string[]>([]);

  const handleSubmit = () => {
    if (!content.trim()) return;
    onSubmit(content, rating);
    setContent('');
    setRating(5);
    setImages([]);
  };

  // 模拟添加图片
  const handleAddImage = () => {
    if (images.length >= 3) return;
    const newImage = `https://images.unsplash.com/photo-${Date.now()}?w=400&q=80`;
    setImages([...images, newImage]);
  };

  return (
    <div className="bg-slate-50 rounded-xl p-4 space-y-4">
      <h4 className="font-medium text-slate-800">发表评论</h4>
      
      {/* 评分选择 */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-slate-600">评分：</span>
        <StarRating rating={rating} size="md" interactive onChange={setRating} />
      </div>

      {/* 评论输入 */}
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="分享您的使用体验..."
        rows={3}
        className="w-full px-4 py-3 text-sm border border-slate-200 rounded-lg resize-none focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
      />

      {/* 图片上传 */}
      <div className="flex items-center gap-2">
        <button
          onClick={handleAddImage}
          disabled={images.length >= 3}
          className={cn(
            'flex items-center gap-1.5 px-3 py-2 text-sm rounded-lg border transition-colors',
            images.length >= 3
              ? 'border-slate-200 text-slate-300 cursor-not-allowed'
              : 'border-slate-300 text-slate-600 hover:border-primary-400 hover:text-primary-600'
          )}
        >
          <ImageIcon size={16} />
          添加图片 ({images.length}/3)
        </button>

        {/* 预览已添加的图片 */}
        {images.map((img, idx) => (
          <div key={idx} className="relative w-12 h-12 rounded-lg overflow-hidden">
            <img src={img} alt="" className="w-full h-full object-cover" />
            <button
              onClick={() => setImages(images.filter((_, i) => i !== idx))}
              className="absolute top-0 right-0 w-4 h-4 bg-black/50 text-white rounded-full flex items-center justify-center text-xs"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      {/* 提交按钮 */}
      <div className="flex justify-end">
        <button
          onClick={handleSubmit}
          disabled={!content.trim()}
          className="flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg hover:from-primary-700 hover:to-primary-800 disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
        >
          <Send size={16} />
          发布评论
        </button>
      </div>
    </div>
  );
}

// 主组件
export default function CommentSection({ targetType, targetId, title = '用户评价' }: CommentSectionProps) {
  const [showAllComments, setShowAllComments] = useState(false);
  const [showWriteForm, setShowWriteForm] = useState(false);

  const {
    getComments,
    getCommentStats,
    addComment,
    likeComment,
    addReply,
  } = useCommentStore();

  const comments = getComments(targetType, targetId);
  const stats = getCommentStats(targetType, targetId);

  // 显示的评论数量
  const displayComments = showAllComments ? comments : comments.slice(0, 10);

  const handleSubmitComment = (content: string, rating: number) => {
    addComment({
      userId: `user-current`,
      userName: '当前用户',
      userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=current-user',
      rating,
      content,
      targetId,
      targetType,
      isVerified: true,
    });
    setShowWriteForm(false);
  };

  const handleAddReply = (commentId: string) => {
    // 这里简化处理，实际应该获取输入的内容
    addReply(commentId, {
      userId: `user-current`,
      userName: '当前用户',
      userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=current-user',
      content: '这是一条回复',
      isOfficial: false,
    });
  };

  return (
    <section className="py-8 bg-white" id="comments">
      <div className="max-w-3xl mx-auto px-4">
        {/* 标题和统计 */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-900">{title}</h2>
          
          {/* 总体评分 */}
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-2xl font-bold text-amber-500">{stats.averageRating}</div>
              <div className="text-xs text-slate-400">{stats.total} 条评价</div>
            </div>
            <div className="space-y-1">
              {[5, 4, 3, 2, 1].map((star) => (
                <div key={star} className="flex items-center gap-1.5 text-xs">
                  <span className="text-slate-500 w-3">{star}星</span>
                  <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-400 rounded-full"
                      style={{
                        width: `${stats.total > 0 ? (stats.ratingDistribution[star] / stats.total) * 100 : 0}%`,
                      }}
                    />
                  </div>
                  <span className="text-slate-400 w-6 text-right">
                    {stats.ratingDistribution[star]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 写评论按钮 */}
        {!showWriteForm && (
          <button
            onClick={() => setShowWriteForm(true)}
            className="w-full py-3 mb-6 border-2 border-dashed border-slate-200 rounded-xl text-sm text-slate-500 hover:border-primary-400 hover:text-primary-600 transition-colors"
          >
            写下您的使用体验...
          </button>
        )}

        {/* 写评论表单 */}
        {showWriteForm && (
          <div className="mb-6">
            <WriteCommentForm onSubmit={handleSubmitComment} />
          </div>
        )}

        {/* 评论列表 */}
        <div className="divide-y divide-slate-100">
          {displayComments.map((comment) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              onReply={handleAddReply}
              onLike={likeComment}
            />
          ))}
        </div>

        {/* 展开更多按钮 */}
        {!showAllComments && comments.length > 10 && (
          <div className="mt-6 text-center">
            <button
              onClick={() => setShowAllComments(true)}
              className="px-6 py-2.5 text-sm font-medium text-primary-600 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors"
            >
              查看全部 {comments.length} 条评价
            </button>
          </div>
        )}

        {comments.length === 0 && (
          <div className="py-12 text-center text-slate-400">
            暂无评论，快来发表第一条吧~
          </div>
        )}
      </div>
    </section>
  );
}
