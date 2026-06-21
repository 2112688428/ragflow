import { Plus, MessageSquare, Trash2, Clock } from 'lucide-react';
import { cn } from '@/utils';
import { useChatStore } from '@/stores/useChatStore';
import { formatDate } from '@/utils/formatters';

interface ChatSidebarProps {
  onNewChat: () => void;
  onSelectConversation: (id: string) => void;
}

export default function ChatSidebar({ onNewChat, onSelectConversation }: ChatSidebarProps) {
  const { conversations, currentConversationId, setCurrentConversation } = useChatStore();

  const handleSelect = (id: string) => {
    setCurrentConversation(id);
    onSelectConversation(id);
  };

  return (
    <div className="h-full flex flex-col bg-slate-50">
      {/* New Chat Button */}
      <div className="p-4">
        <button
          onClick={onNewChat}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-ai-500 text-white font-medium rounded-xl hover:bg-ai-600 transition-colors shadow-md"
        >
          <Plus size={18} />
          新建对话
        </button>
      </div>

      {/* Conversation List */}
      <div className="flex-1 overflow-y-auto px-3 pb-4 space-y-1">
        {conversations.length === 0 ? (
          <div className="text-center py-8 text-sm text-slate-400">
            <MessageSquare size={32} className="mx-auto mb-2 opacity-30" />
            暂无对话记录
          </div>
        ) : (
          conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => handleSelect(conv.id)}
              className={cn(
                'w-full text-left px-3 py-3 rounded-xl transition-all group',
                currentConversationId === conv.id
                  ? 'bg-white shadow-sm border border-slate-200'
                  : 'hover:bg-white/70'
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className={cn(
                    'font-medium text-sm truncate',
                    currentConversationId === conv.id ? 'text-slate-900' : 'text-slate-700'
                  )}>
                    {conv.title}
                  </p>
                  <p className="flex items-center gap-1 text-xs text-slate-400 mt-1">
                    <Clock size={10} />
                    {formatDate(conv.updated_at)}
                  </p>
                  <p className="text-xs text-slate-400 mt-1 truncate">
                    {conv.messages[conv.messages.length - 1]?.content.slice(0, 50)}...
                  </p>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); }}
                  className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-500 transition-all"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
