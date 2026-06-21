import { useState } from 'react';
import { Search, Loader2, FileText } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import type { SearchResult } from '@/types/knowledgeBase';

interface SearchTestProps {
  kbId: string;
}

export default function SearchTest({ kbId }: SearchTestProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setIsSearching(true);
    setHasSearched(true);

    // Simulate search with mock data
    await new Promise((resolve) => setTimeout(resolve, 800));

    setResults([
      {
        document_id: 'doc-001',
        document_name: '实木家具保养手册.pdf',
        content: `关于"${query}"的搜索结果：实木家具需要定期保养，避免阳光直射，保持室内湿度在45%-65%之间。建议每季度使用木蜡油进行护理...`,
        score: 0.95,
        highlights: [`**${query}**相关的核心内容`],
      },
      {
        document_id: 'doc-006',
        document_name: '新手买房家具选购清单.pdf',
        content: `选购家具时，${query}是一个重要考量因素。建议根据房间尺寸、使用频率和预算来综合决策...`,
        score: 0.82,
        highlights: [`推荐关注${query}相关参数`],
      },
    ]);
    setIsSearching(false);
  };

  return (
    <Card>
      <h3 className="font-display font-semibold text-lg text-slate-900 mb-4">检索测试</h3>
      <p className="text-sm text-slate-500 mb-4">输入关键词测试知识库的检索效果和相关性评分。</p>

      <div className="flex gap-3 mb-6">
        <Input
          placeholder="输入搜索关键词..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          leftIcon={<Search size={18} />}
          className="flex-1"
        />
        <Button onClick={handleSearch} isLoading={isSearching} disabled={!query.trim()}>
          搜索
        </Button>
      </div>

      {/* Results */}
      {hasSearched && !isSearching && results.length > 0 && (
        <div className="space-y-3 animate-fade-in">
          <p className="text-sm text-slate-500">找到 {results.length} 条结果：</p>
          {results.map((result, idx) => (
            <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex items-center gap-2 min-w-0">
                  <FileText size={16} className="text-primary-500 shrink-0" />
                  <span className="font-medium text-sm text-primary-700 truncate">
                    {result.document_name}
                  </span>
                </div>
                <Badge variant="primary" size="sm">
                  {(result.score * 100).toFixed(0)}%
                </Badge>
              </div>
              <p className="text-sm text-slate-600 line-clamp-3">{result.content}</p>
              {result.highlights.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {result.highlights.map((hl, i) => (
                    <span key={i} className="text-xs px-2 py-0.5 bg-amber-50 text-amber-700 rounded">
                      {hl}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {hasSearched && !isSearching && results.length === 0 && (
        <div className="text-center py-8 text-slate-400">
          <Search size={32} className="mx-auto mb-2 opacity-30" />
          未找到匹配的结果
        </div>
      )}
    </Card>
  );
}
