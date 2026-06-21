export interface KnowledgeBase {
  id: string;
  name: string;
  description: string;
  cover_image?: string;
  document_count: number;
  chunk_count: number;
  is_public: boolean;
  tags: string[];
  created_at: string;
  updated_at: string;
}

export interface Document {
  id: string;
  name: string;
  type: string;
  size: number;
  parse_status: 'pending' | 'parsing' | 'success' | 'failed';
  created_at: string;
  kb_id: string;
}

export interface SearchResult {
  document_id: string;
  document_name: string;
  content: string;
  score: number;
  highlights: string[];
}

export interface KBStats {
  totalDocuments: number;
  totalChunks: number;
  totalQueries: number;
  avgScore: number;
  topTopics: Array<{ topic: string; count: number }>;
}
