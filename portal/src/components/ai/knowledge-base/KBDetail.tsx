import { useState, useEffect } from 'react';
import { FileText, Clock, Hash, CheckCircle, XCircle, Loader2, Upload } from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import type { KnowledgeBase, Document, KBStats } from '@/types/knowledgeBase';
import { formatDate, formatFileSize, formatNumber } from '@/utils/formatters';
import DocumentList from './DocumentList';
import SearchTest from './SearchTest';
import StatsPanel from './StatsPanel';
import { PARSE_STATUS_LABELS } from '@/constants/chat';
import FileUpload from '@/components/FileUpload';
import { useKnowledgeStore } from '@/stores/useKnowledgeStore';

interface KBDetailProps {
  kb: KnowledgeBase | null;
  documents: Document[];
  stats: KBStats | null;
  isLoading: boolean;
}

type TabType = 'documents' | 'search' | 'stats';

export default function KBDetail({ kb, documents, stats, isLoading }: KBDetailProps) {
  const [activeTab, setActiveTab] = useState<TabType>('documents');
  const { addDocument, documents: storeDocs } = useKnowledgeStore();

  // 确保知识库有对应的文档记录（用于文件上传）
  useEffect(() => {
    if (kb && !storeDocs.find(d => d.id === kb.id)) {
      addDocument({
        title: kb.name,
        description: kb.description,
        files: [],
        isPublic: kb.is_public,
        category: 'default',
        tags: kb.tags,
      });
    }
  }, [kb?.id]);

  if (!kb && !isLoading) {
    return (
      <div className="text-center py-20">
        <FileText size={48} className="mx-auto text-slate-300 mb-4" />
        <p className="text-slate-500">未找到该知识库</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="h-40 bg-slate-200 rounded-2xl" />
        <div className="h-8 w-64 bg-slate-200 rounded" />
        <div className="h-64 bg-slate-200 rounded-xl" />
      </div>
    );
  }

  if (!kb) return null;

  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'documents', label: `文档管理 (${documents.length})`, icon: <FileText size={14} /> },
    { id: 'search', label: '检索测试', icon: <Hash size={14} /> },
    { id: 'stats', label: '统计概览', icon: <Clock size={14} /> },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <Card className="relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-ai-100/50 to-transparent rounded-bl-full" />
        <div className="relative">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="font-display text-2xl font-bold text-slate-900">{kb.name}</h1>
                <Badge variant={kb.is_public ? 'success' : 'default'}>
                  {kb.is_public ? '公开' : '私有'}
                </Badge>
              </div>
              <p className="text-slate-600 max-w-2xl">{kb.description}</p>

              <div className="flex flex-wrap gap-2 mt-3">
                {kb.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 shrink-0">
              <div className="text-center px-4 py-3 bg-slate-50 rounded-xl">
                <p className="text-xl font-bold text-primary-800">{formatNumber(kb.document_count)}</p>
                <p className="text-xs text-slate-500">文档数</p>
              </div>
              <div className="text-center px-4 py-3 bg-slate-50 rounded-xl">
                <p className="text-xl font-bold text-ai-600">{formatNumber(kb.chunk_count)}</p>
                <p className="text-xs text-slate-500">分块数</p>
              </div>
              <div className="text-center px-4 py-3 bg-slate-50 rounded-xl">
                <p className="text-sm font-medium text-slate-700">{formatDate(kb.updated_at)}</p>
                <p className="text-xs text-slate-500">更新时间</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab.id
                ? 'bg-white text-primary-800 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="animate-fade-in">
        {activeTab === 'documents' && (
          <div className="space-y-6">
            {/* 文件上传区域 */}
            <Card>
              <div className="flex items-center gap-2 mb-4">
                <Upload size={18} className="text-primary-600" />
                <h3 className="font-semibold text-slate-900">上传文档</h3>
              </div>
              <p className="text-sm text-slate-500 mb-4">
                上传 PDF、Word、Excel 等文件到知识库，系统将自动解析内容用于智能问答。
              </p>
              {kb ? (
                <FileUpload docId={kb.id} />
              ) : (
                <div className="text-center py-8 text-slate-400">
                  请先选择一个知识库
                </div>
              )}
            </Card>

            {/* 已上传文档列表 */}
            <DocumentList documents={documents} isLoading={isLoading} />
          </div>
        )}
        {activeTab === 'search' && <SearchTest kbId={kb.id} />}
        {activeTab === 'stats' && <StatsPanel stats={stats} />}
      </div>
    </div>
  );
}
