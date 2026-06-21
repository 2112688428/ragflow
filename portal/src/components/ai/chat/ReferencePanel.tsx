import { X, FileText, ExternalLink } from 'lucide-react';
import { useChatStore } from '@/stores/useChatStore';
import type { Reference } from '@/types/chat';

interface ReferencePanelProps {
  onClose: () => void;
}

export default function ReferencePanel({ onClose }: ReferencePanelProps) {
  const { getCurrentConversation } = useChatStore();
  const conversation = getCurrentConversation();

  // Collect all references from messages
  const allReferences: Reference[] = [];
  conversation?.messages.forEach((msg) => {
    if (msg.references) {
      allReferences.push(...msg.references);
    }
  });

  return (
    <div className="h-full flex flex-col bg-slate-50">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200">
        <h3 className="font-semibold text-sm text-slate-900">参考资料</h3>
        <button
          onClick={onClose}
          className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
        >
          <X size={16} />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {allReferences.length === 0 ? (
          <div className="text-center py-12 text-sm text-slate-400">
            <FileText size={32} className="mx-auto mb-2 opacity-30" />
            <p>暂无参考资料</p>
            <p className="text-xs mt-1">AI 回答时将显示引用来源</p>
          </div>
        ) : (
          allReferences.map((ref, idx) => (
            <div
              key={`${ref.document_id}-${idx}`}
              className="bg-white rounded-xl p-4 border border-slate-200 hover:shadow-sm transition-shadow"
            >
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center shrink-0">
                  <FileText size={14} className="text-amber-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-sm text-slate-900 truncate">
                    {ref.document_name}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                    {ref.content}
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs text-ai-600 font-medium">
                      相关度 {(ref.score * 100).toFixed(0)}%
                    </span>
                    {ref.page_number && (
                      <span className="text-xs text-slate-400">
                        第{ref.page_number}页
                      </span>
                    )}
                    <a href="#" className="text-xs text-primary-600 hover:underline inline-flex items-center gap-0.5 ml-auto">
                      查看 <ExternalLink size={10} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
