import { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Mic, Loader2 } from 'lucide-react';
import { cn } from '@/utils';

interface ChatInputProps {
  onSend: (content: string) => void;
  isLoading?: boolean;
  onStop?: () => void;
}

export default function ChatInput({ onSend, isLoading = false, onStop }: ChatInputProps) {
  const [content, setContent] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 160)}px`;
    }
  }, [content]);

  const handleSend = () => {
    if (!content.trim() || isLoading) return;
    onSend(content);
    setContent('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !isLoading) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="relative">
      <div className="flex items-end gap-2 rounded-2xl border border-slate-300 bg-white px-4 py-3 focus-within:border-ai-400 focus-within:ring-2 focus-within:ring-ai-100 transition-all shadow-sm">
        <button
          type="button"
          className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors shrink-0"
          title="添加附件"
        >
          <Paperclip size={18} />
        </button>

        <textarea
          ref={textareaRef}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={isLoading ? "AI 正在回答中，请稍候..." : "输入您的问题..."}
          rows={1}
          disabled={isLoading}
          className={cn(
            "flex-1 resize-none outline-none text-sm max-h-40 leading-relaxed",
            isLoading
              ? "text-slate-400 bg-slate-50 cursor-not-allowed"
              : "text-slate-800 placeholder:text-slate-400"
          )}
        />

        <button
          type="button"
          className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors shrink-0"
          title="语音输入"
        >
          <Mic size={18} />
        </button>

        {isLoading ? (
          <button
            onClick={onStop}
            className="p-2.5 rounded-xl transition-all shrink-0 bg-red-500 text-white hover:bg-red-600 shadow-md animate-pulse"
            title="停止生成"
          >
            <Loader2 size={16} className="animate-spin" />
          </button>
        ) : (
          <button
            onClick={handleSend}
            disabled={!content.trim()}
            className={cn(
              'p-2.5 rounded-xl transition-all shrink-0',
              content.trim()
                ? 'bg-ai-500 text-white hover:bg-ai-600 shadow-md hover:shadow-lg'
                : 'bg-slate-100 text-slate-300 cursor-not-allowed'
            )}
          >
            <Send size={16} />
          </button>
        )}
      </div>
      <p className="text-xs text-slate-400 mt-2 text-center">
        AI 助手基于 RAGFlow 技术驱动，回答仅供参考，具体以实际为准
      </p>
    </div>
  );
}
