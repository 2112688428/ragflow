export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  references?: Reference[];
  timestamp: string;
  isLoading?: boolean;
  error?: string;
}

export interface Reference {
  document_id: string;
  document_name: string;
  content: string;
  score: number;
  page_number?: number;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  created_at: string;
  updated_at: string;
  knowledge_base_id?: string;
  agent_id?: string;
}

export interface ChatRequest {
  conversation_id?: string;
  messages: Array<{
    role: 'user' | 'assistant' | 'system';
    content: string;
  }>;
  knowledge_base_ids?: string[];
  stream?: boolean;
}

export interface ChatResponse {
  id: string;
  choices: Array<{
    message: {
      role: 'assistant';
      content: string;
    };
    references?: Reference[];
  }>;
}
