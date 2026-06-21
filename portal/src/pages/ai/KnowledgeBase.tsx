import { useState } from 'react';
import KBList from '@/components/ai/knowledge-base/KBList';
import KBDetail from '@/components/ai/knowledge-base/KBDetail';
import { useKnowledgeBase } from '@/hooks/useKnowledgeBase';
import { useParams, useNavigate } from 'react-router-dom';
import { BookOpen, ArrowLeft } from 'lucide-react';
import Button from '@/components/ui/Button';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';

function KnowledgeBaseList() {
  const { knowledgeBases, isLoading } = useKnowledgeBase();
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div>
      {/* Header */}
      <div className="bg-gradient-to-br from-ai-900 to-primary-900 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm mb-4">
            <BookOpen size={16} />
            企业知识库
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-3">知识库中心</h1>
          <p className="text-ai-200 text-lg max-w-xl mx-auto">
            汇聚名辉家具的专业知识资产，包括产品手册、选购指南、保养攻略等丰富资料
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="py-12 md:py-16 bg-slate-50 min-h-[60vh]">
        <div className="container mx-auto px-4">
          <KBList
            knowledgeBases={knowledgeBases}
            isLoading={isLoading}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        </div>
      </div>
    </div>
  );
}

function KnowledgeBaseDetailView() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currentKB, documents, stats, isLoading } = useKnowledgeBase(id);

  return (
    <div>
      {/* Header */}
      <div className="bg-gradient-to-br from-ai-900 to-primary-900 text-white py-10">
        <div className="container mx-auto px-4">
          <Link to={ROUTES.KNOWLEDGE_BASE} className="inline-flex items-center gap-1 text-ai-300 hover:text-white text-sm mb-4 transition-colors">
            <ArrowLeft size={16} />
            返回知识库列表
          </Link>
          <h1 className="font-display text-2xl font-bold">知识库详情</h1>
        </div>
      </div>

      {/* Content */}
      <div className="py-10 bg-slate-50 min-h-[60vh]">
        <div className="container mx-auto px-4">
          <KBDetail kb={currentKB} documents={documents} stats={stats} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
}

export default function KnowledgeBasePage() {
  const { id } = useParams<{ id: string }>();

  if (id) {
    return <KnowledgeBaseDetailView />;
  }

  return <KnowledgeBaseList />;
}
