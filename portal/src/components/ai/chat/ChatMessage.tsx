import { User, Bot } from 'lucide-react';
import { cn } from '@/utils';
import type { Message } from '@/types/chat';
import MarkdownRenderer from './MarkdownRenderer';
import TypingIndicator from './TypingIndicator';

interface ChatMessageProps {
  message: Message;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';

  return (
    <div className={cn('flex gap-3 animate-fade-in', isUser ? 'flex-row-reverse' : 'flex-row')}>
      {/* Avatar */}
      <div
        className={cn(
          'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1',
          isUser
            ? 'bg-primary-600 text-white'
            : 'bg-gradient-to-br from-ai-400 to-ai-600 text-white'
        )}
      >
        {isUser ? <User size={16} /> : <Bot size={16} />}
      </div>

      {/* Content */}
      <div className={cn('max-w-[80%] space-y-2', isUser ? 'items-end' : 'items-start')}>
        <div
          className={cn(
            'rounded-2xl px-4 py-3',
            isUser
              ? 'bg-primary-800 text-white rounded-tr-sm'
              : 'bg-chat-ai border border-chat-border rounded-tl-sm'
          )}
        >
          {message.isLoading && !message.content ? (
            <TypingIndicator />
          ) : (
            <div className={isUser ? '' : 'prose prose-slate prose-sm max-w-none'}>
              <MarkdownRenderer content={message.content} />
            </div>
          )}

          {message.error && (
            <p className="text-red-500 text-xs mt-2">{message.error}</p>
          )}
        </div>

        {/* Timestamp */}
        <span className="text-xs text-slate-400 px-1">
          {new Date(message.timestamp).toLocaleTimeString('zh-CN', {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </span>

        {/* References */}
        {!isUser && message.references && message.references.length > 0 && (
          <div className="space-y-1.5 mt-2">
            {message.references.map((ref, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2 p-2 bg-amber-50 rounded-lg text-xs"
              >
                <span className="text-amber-500 font-medium">📄</span>
                <div className="flex-1 min-w-0">
                  <span className="font-medium text-amber-800 truncate block">
                    {ref.document_name}
                  </span>
                  <span className="text-amber-600">相关度 {(ref.score * 100).toFixed(0)}%</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
