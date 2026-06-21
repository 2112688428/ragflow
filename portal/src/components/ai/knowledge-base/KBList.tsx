import { Search } from 'lucide-react';
import Input from '@/components/ui/Input';
import KBCard from './KBCard';
import SkeletonCard from '@/components/ui/Skeleton';
import type { KnowledgeBase } from '@/types/knowledgeBase';

interface KBListProps {
  knowledgeBases: KnowledgeBase[];
  isLoading?: boolean;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function KBList({ knowledgeBases, isLoading, searchQuery, onSearchChange }: KBListProps) {
  const filteredKBs = searchQuery
    ? knowledgeBases.filter(
        (kb) =>
          kb.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          kb.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          kb.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : knowledgeBases;

  return (
    <div>
      {/* Search Bar */}
      <div className="max-w-md mb-8">
        <Input
          placeholder="搜索知识库..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          leftIcon={<Search size={18} />}
        />
      </div>

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : filteredKBs.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-slate-500">未找到匹配的知识库</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredKBs.map((kb) => (
            <KBCard key={kb.id} kb={kb} />
          ))}
        </div>
      )}
    </div>
  );
}
