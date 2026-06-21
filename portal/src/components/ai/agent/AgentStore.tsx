import { useState } from 'react';
import { Sparkles, Headphones, PenTool, Wrench, DollarSign, BarChart3, Bot } from 'lucide-react';
import AgentGrid from './AgentGrid';
import Input from '@/components/ui/Input';
import { useIsMobile } from '@/hooks/useMediaQuery';
import type { Agent } from '@/types/agent';
import { mockAgents } from '@/data/mockAgents';

const categoryIcons = {
  all: <Sparkles size={18} />,
  service: <Headphones size={18} />,
  tool: <Wrench size={18} />,
  creative: <PenTool size={18} />,
  analysis: <DollarSign size={18} />,
  search: <BarChart3 size={18} />,
};

type Category = keyof typeof categoryIcons;

export default function AgentStore() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const isMobile = useIsMobile();

  // Filter agents
  let filteredAgents = mockAgents.filter(a => a.is_public);

  if (activeCategory !== 'all') {
    const typeMap: Record<Category, string[]> = {
      all: [],
      service: ['customer_service'],
      tool: ['custom'],
      creative: ['content_creator'],
      analysis: ['data_analyst'],
      search: ['search_assistant', 'document_analyst'],
    };
    filteredAgents = filteredAgents.filter(a =>
      typeMap[activeCategory].includes(a.type)
    );
  }

  if (searchQuery) {
    filteredAgents = filteredAgents.filter(
      a =>
        a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-ai-50 text-ai-700 rounded-full text-sm font-medium mb-6">
          <Bot size={16} />
          AI 应用商店
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          探索智能助手，提升工作效率
        </h1>
        <p className="text-slate-600 leading-relaxed">
          名辉家具为您打造了一系列专业的 AI 助手，涵盖选购咨询、空间设计、
          产品保养等多个领域，让 AI 为您的生活带来更多便利。
        </p>
      </div>

      {/* Search & Filters */}
      <div className="max-w-2xl mx-auto space-y-4">
        <Input
          placeholder="搜索 AI 助手..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          leftIcon={<Sparkles size={18} />}
        />

        <div className={`flex ${isMobile ? 'overflow-x-auto pb-2' : 'justify-center'} gap-2`}>
          {(Object.keys(categoryIcons) as Category[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? 'bg-ai-500 text-white shadow-md'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-ai-300 hover:bg-ai-50'
              }`}
            >
              {categoryIcons[cat]}
              {{
                all: '全部',
                service: '客服类',
                tool: '工具类',
                creative: '创作类',
                analysis: '分析类',
                search: '搜索类',
              }[cat]}
            </button>
          ))}
        </div>
      </div>

      {/* Agent Grid */}
      <AgentGrid agents={filteredAgents} />

      {filteredAgents.length === 0 && (
        <div className="text-center py-16">
          <Bot size={48} className="mx-auto text-slate-300 mb-4" />
          <p className="text-slate-500">未找到匹配的 AI 助手</p>
        </div>
      )}

      {/* Bottom CTA */}
      <div className="text-center py-8 bg-gradient-to-r from-ai-50 to-primary-50 rounded-2xl">
        <p className="text-slate-600 mb-3">没有找到合适的助手？</p>
        <p className="text-sm text-slate-500">
          我们持续开发新的 AI 能力，敬请期待更多精彩应用。
        </p>
      </div>
    </div>
  );
}
