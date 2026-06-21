import { useState, useEffect, useRef } from 'react';
import { useChat } from '@/hooks/useChat';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import ChatSidebar from './ChatSidebar';
import ReferencePanel from './ReferencePanel';
import QuickQuestions from './QuickQuestions';
import { useIsMobile } from '@/hooks/useMediaQuery';
import { Bot, PanelRightClose, PanelRightOpen } from 'lucide-react';
import { cn } from '@/utils';

export default function ChatContainer() {
  const { messages, sendMessage, isLoading, stopGenerating } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  const [showSidebar, setShowSidebar] = useState(!isMobile);
  const [showReferences, setShowReferences] = useState(false);

  // 创建新对话（清空当前消息）
  const handleNewChat = () => {
    // 通过创建新对话来重置
    window.location.reload();
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (content: string) => {
    if (!content.trim()) return;
    sendMessage(content);
  };

  const handleQuickQuestion = (question: string) => {
    sendMessage(question);
  };

  return (
    <div className="flex h-[calc(100vh-64px)] bg-white">
      {/* Sidebar */}
      {showSidebar && (
        <div className={cn(
          'w-72 border-r border-slate-200 flex-shrink-0 hidden md:block',
          isMobile && 'hidden'
        )}>
          <ChatSidebar
            onNewChat={handleNewChat}
            onSelectConversation={(id) => {}}
          />
        </div>
      )}

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200">
          <div className="flex items-center gap-2">
            {!isMobile && (
              <button
                onClick={() => setShowSidebar(!showSidebar)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
              >
                {showSidebar ? <PanelRightClose size={18} /> : <PanelRightOpen size={18} />}
              </button>
            )}
            <div className="flex items-center gap-2">
              <Bot size={20} className="text-ai-500" />
              <h1 className="font-display font-semibold text-slate-900">名辉智能助手</h1>
            </div>
          </div>
          <button
            onClick={() => setShowReferences(!showReferences)}
            className={cn(
              'px-3 py-1.5 text-sm rounded-lg transition-colors',
              showReferences ? 'bg-ai-50 text-ai-700' : 'text-slate-500 hover:bg-slate-100'
            )}
          >
            参考资料
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
            {messages.length === 0 && (
              <QuickQuestions onSelectQuestion={handleQuickQuestion} />
            )}
            {messages.map((msg) => (
              <ChatMessage key={msg.id} message={msg} />
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input */}
        <div className="border-t border-slate-200 p-4">
          <div className="max-w-3xl mx-auto">
            <ChatInput
              onSend={handleSendMessage}
              isLoading={isLoading}
              onStop={stopGenerating}
            />
          </div>
        </div>
      </div>

      {/* Reference Panel */}
      {showReferences && !isMobile && (
        <div className="w-80 border-l border-slate-200 flex-shrink-0 hidden lg:block overflow-y-auto">
          <ReferencePanel onClose={() => setShowReferences(false)} />
        </div>
      )}
    </div>
  );
}
