import { FileText, MessageSquare, TrendingUp, BarChart3 } from 'lucide-react';
import Card from '@/components/ui/Card';
import type { KBStats } from '@/types/knowledgeBase';
import { formatNumber } from '@/utils/formatters';

interface StatsPanelProps {
  stats: KBStats | null;
}

export default function StatsPanel({ stats }: StatsPanelProps) {
  if (!stats) {
    return (
      <div className="text-center py-16">
        <BarChart3 size={48} className="mx-auto text-slate-300 mb-4" />
        <p className="text-slate-500">暂无统计数据</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Overview Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={<FileText size={20} />}
          label="总文档数"
          value={formatNumber(stats.totalDocuments)}
          color="blue"
        />
        <StatCard
          icon={<MessageSquare size={20} />}
          label="总分块数"
          value={formatNumber(stats.totalChunks)}
          color="indigo"
        />
        <StatCard
          icon={<TrendingUp size={20} />}
          label="总查询次数"
          value={formatNumber(stats.totalQueries)}
          color="green"
        />
        <StatCard
          icon={<BarChart3 size={20} />}
          label="平均相关性"
          value={`${(stats.avgScore * 100).toFixed(0)}%`}
          color="orange"
        />
      </div>

      {/* Top Topics */}
      <Card>
        <h3 className="font-semibold text-slate-900 mb-4">热门主题分布</h3>
        <div className="space-y-4">
          {stats.topTopics.map((topic, idx) => (
            <div key={topic.topic}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-medium text-slate-700">{topic.topic}</span>
                <span className="text-sm text-slate-500">{topic.count} 次</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    idx === 0 ? 'bg-primary-500' :
                    idx === 1 ? 'bg-ai-400' :
                    idx === 2 ? 'bg-emerald-400' :
                    'bg-amber-400'
                  }`}
                  style={{
                    width: `${(topic.count / stats.topTopics[0].count) * 100}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: 'blue' | 'indigo' | 'green' | 'orange';
}) {
  const colors = {
    blue: 'from-blue-500 to-blue-600',
    indigo: 'from-indigo-500 to-indigo-600',
    green: 'from-emerald-500 to-emerald-600',
    orange: 'from-orange-500 to-orange-600',
  };

  return (
    <Card padding="none" className="overflow-hidden">
      <div className={`p-5 bg-gradient-to-br ${colors[color]} text-white`}>
        <div className="opacity-80 mb-2">{icon}</div>
        <p className="text-2xl font-bold">{value}</p>
        <p className="text-sm opacity-80 mt-1">{label}</p>
      </div>
    </Card>
  );
}
