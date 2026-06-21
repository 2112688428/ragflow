export const API_ENDPOINTS = {
  // Chat
  CHAT_COMPLETIONS: '/chat/completions',
  CONVERSATIONS: '/conversations',

  // Knowledge Base
  KNOWLEDGE_BASE_LIST: '/knowledgebase/public',
  KNOWLEDGE_BASE_DETAIL: (id: string) => `/knowledgebase/${id}`,
  KNOWLEDGE_BASE_DOCUMENTS: (id: string) => `/knowledgebase/${id}/documents`,
  KNOWLEDGE_BASE_SEARCH: (id: string) => `/knowledgebase/${id}/search`,
  KNOWLEDGE_BASE_STATS: (id: string) => `/knowledgebase/${id}/stats`,

  // Agents
  AGENTS_LIST: '/agents',
  AGENT_DETAIL: (id: string) => `/agents/${id}`,
  AGENT_CHAT: (id: string) => `/agents/${id}/chat`,
} as const;

export const RAGFLOW_API_URL = import.meta.env.VITE_RAGFLOW_API_URL || 'http://localhost:9380';
