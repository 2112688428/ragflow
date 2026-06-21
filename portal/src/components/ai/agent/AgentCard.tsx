import { Link } from 'react-router-dom';
import { Bot, Users, Star } from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import type { Agent } from '@/types/agent';
import { agentTypeLabels } from '@/types/agent';
import { formatNumber } from '@/utils/formatters';

interface AgentCardProps {
  agent: Agent;
}

export default function AgentCard({ agent }: AgentCardProps) {
  return (
    <Card hover className="relative overflow-hidden group">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-ai-50 to-transparent rounded-bl-full opacity-60 group-hover:opacity-100 transition-opacity" />

      <div className="relative">
        {/* Avatar & Info */}
        <div className="flex items-start gap-4 mb-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-ai-100 to-ai-200 flex items-center justify-center text-2xl shrink-0 shadow-sm">
            {agent.avatar}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-display font-semibold text-lg text-slate-900 truncate">
                {agent.name}
              </h3>
              {!agent.is_public && (
                <Badge variant="default" size="sm">内测</Badge>
              )}
            </div>
            <Badge variant="info" size="sm">
              {agentTypeLabels[agent.type]}
            </Badge>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-slate-600 leading-relaxed mb-4 line-clamp-3">
          {agent.description}
        </p>

        {/* Stats */}
        <div className="flex items-center gap-4 mb-4 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <Users size={12} />
            {formatNumber(agent.usage_stats.total_conversations)} 次对话
          </span>
          <span className="flex items-center gap-1">
            <Star size={12} className="text-amber-400" />
            {agent.usage_stats.satisfaction_rate}% 好评率
          </span>
        </div>

        {/* Tools Preview */}
        {agent.config.tools.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4 pt-3 border-t border-slate-100">
            {agent.config.tools.slice(0, 3).map((tool) => (
              <span
                key={tool.name}
                className="px-2 py-0.5 bg-slate-100 text-slate-500 text-xs rounded-md"
              >
                {tool.name}
              </span>
            ))}
            {agent.config.tools.length > 3 && (
              <span className="px-2 py-0.5 text-xs text-slate-400">
                +{agent.config.tools.length - 3}
              </span>
            )}
          </div>
        )}

        {/* CTA */}
        <Link to={`/chat?agent=${agent.id}`}>
          <Button variant="ai" size="sm" className="w-full" leftIcon={<Bot size={15} />}>
            立即体验
          </Button>
        </Link>
      </div>
    </Card>
  );
}
