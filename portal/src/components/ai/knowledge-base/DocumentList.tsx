import { FileText, FileType2, FileSpreadsheet, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import type { Document } from '@/types/knowledgeBase';
import { formatFileSize, formatDate } from '@/utils/formatters';
import { PARSE_STATUS_LABELS } from '@/constants/chat';

interface DocumentListProps {
  documents: Document[];
  isLoading?: boolean;
}

const typeIcons: Record<string, React.ReactNode> = {
  pdf: <FileText size={16} className="text-red-500" />,
  word: <FileType2 size={16} className="text-blue-500" />,
  excel: <FileSpreadsheet size={16} className="text-green-500" />,
};

const statusConfig: Record<Document['parse_status'], { icon: React.ReactNode; variant: 'success' | 'warning' | 'danger' | 'default' }> = {
  success: { icon: <CheckCircle size={14} />, variant: 'success' },
  parsing: { icon: <Loader2 size={14} className="animate-spin" />, variant: 'warning' },
  pending: { icon: <Loader2 size={14} />, variant: 'default' },
  failed: { icon: <XCircle size={14} />, variant: 'danger' },
};

export default function DocumentList({ documents, isLoading }: DocumentListProps) {
  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-16 bg-slate-100 rounded-lg animate-pulse" />
        ))}
      </div>
    );
  }

  if (documents.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300">
        <FileText size={40} className="mx-auto text-slate-300 mb-3" />
        <p className="text-slate-500">暂无文档</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      {/* Table Header */}
      <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-3 bg-slate-50 text-xs font-medium text-slate-500 uppercase tracking-wider">
        <div className="col-span-4">文件名</div>
        <div className="col-span-2">类型</div>
        <div className="col-span-2">大小</div>
        <div className="col-span-2">状态</div>
        <div className="col-span-2">上传时间</div>
      </div>

      {/* Table Body */}
      <div className="divide-y divide-slate-100">
        {documents.map((doc) => {
          const status = statusConfig[doc.parse_status];
          return (
            <div
              key={doc.id}
              className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 px-5 py-4 hover:bg-slate-50 transition-colors items-center"
            >
              {/* Name */}
              <div className="col-span-12 md:col-span-4 flex items-center gap-3 min-w-0">
                <span>{typeIcons[doc.type] || <FileText size={16} className="text-slate-400" />}</span>
                <span className="font-medium text-sm text-slate-800 truncate">{doc.name}</span>
              </div>

              {/* Type */}
              <div className="col-span-6 md:col-span-2 text-xs text-slate-500 uppercase hidden md:block">
                {doc.type}
              </div>

              {/* Size */}
              <div className="col-span-6 md:col-span-2 text-sm text-slate-600 hidden md:block">
                {formatFileSize(doc.size)}
              </div>

              {/* Status */}
              <div className="col-span-6 md:col-span-2">
                <Badge variant={status.variant} size="sm">
                  <span className="flex items-center gap-1 mr-0.5">{status.icon}</span>
                  {PARSE_STATUS_LABELS[doc.parse_status]}
                </Badge>
              </div>

              {/* Date */}
              <div className="col-span-6 md:col-span-2 text-xs text-slate-400 hidden md:block">
                {formatDate(doc.created_at)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
