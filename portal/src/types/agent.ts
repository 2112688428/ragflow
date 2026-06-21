export type AgentType =
  | 'customer_service'
  | 'document_analyst'
  | 'search_assistant'
  | 'data_analyst'
  | 'content_creator'
  | 'custom';

export interface ToolConfig {
  name: string;
  description: string;
  enabled: boolean;
}

export interface AgentConfig {
  system_prompt: string;
  knowledge_base_ids: string[];
  tools: ToolConfig[];
  temperature: number;
  max_tokens: number;
}

export interface Agent {
  id: string;
  name: string;
  description: string;
  avatar: string;
  type: AgentType;
  is_public: boolean;
  config: AgentConfig;
  usage_stats: {
    total_conversations: number;
    satisfaction_rate: number;
  };
}

export const agentTypeLabels: Record<AgentType, string> = {
  customer_service: '客服助手',
  document_analyst: '文档分析师',
  search_assistant: '搜索助手',
  data_analyst: '数据分析师',
  content_creator: '内容创作师',
  custom: '自定义助手',
};

export const agentTypeIcons: Record<AgentType, string> = {
  customer_service: 'HeadphonesIcon',
  document_analyst: 'FileTextIcon',
  search_assistant: 'SearchIcon',
  data_analyst: 'BarChart3Icon',
  content_creator: 'PenToolIcon',
  custom: 'BotIcon',
};
