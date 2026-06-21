import api from './api';
import type { KnowledgeBase, Document, SearchResult, KBStats } from '@/types/knowledgeBase';
import { mockKnowledgeBases, mockDocuments } from '@/data/mockKnowledgeBase';

// 快速失败超时配置（开发环境无后端时快速回退到mock数据）
const QUICK_TIMEOUT = 2000; // 2秒超时

export const knowledgeBaseService = {
  async getList(): Promise<KnowledgeBase[]> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), QUICK_TIMEOUT);
      const data = await api.get<any, KnowledgeBase[]>('/knowledgebase/public', { signal: controller.signal });
      clearTimeout(timeoutId);
      return data;
    } catch {
      return mockKnowledgeBases.filter(kb => kb.is_public);
    }
  },

  async getDetail(id: string): Promise<KnowledgeBase | undefined> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), QUICK_TIMEOUT);
      const data = await api.get<any, KnowledgeBase>(`/knowledgebase/${id}`, { signal: controller.signal });
      clearTimeout(timeoutId);
      return data;
    } catch {
      return mockKnowledgeBases.find(kb => kb.id === id);
    }
  },

  async getDocuments(kbId: string): Promise<Document[]> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), QUICK_TIMEOUT);
      const res = await api.get<any, Document[]>(`/knowledgebase/${kbId}/documents`, { signal: controller.signal });
      clearTimeout(timeoutId);
      return res || [];
    } catch {
      return mockDocuments[kbId] || [];
    }
  },

  async search(kbId: string, query: string, topK: number = 5): Promise<SearchResult[]> {
    try {
      return await api.post(`/knowledgebase/${kbId}/search`, { query, top_k: topK });
    } catch {
      return [
        {
          document_id: 'doc-001',
          document_name: '实木家具保养手册.pdf',
          content: `关于"${query}"的搜索结果：实木家具需要定期保养，避免阳光直射，保持室内湿度在45%-65%之间...`,
          score: 0.92,
          highlights: [`**${query}**相关的核心内容`],
        },
      ];
    }
  },

  async getStats(id: string): Promise<KBStats> {
    try {
      return await api.get(`/knowledgebase/${id}/stats`);
    } catch {
      const kb = mockKnowledgeBases.find(k => k.id === id);
      return {
        totalDocuments: kb?.document_count || 0,
        totalChunks: kb?.chunk_count || 0,
        totalQueries: Math.floor(Math.random() * 1000) + 500,
        avgScore: 0.87,
        topTopics: [
          { topic: '保养方法', count: 120 },
          { topic: '选购建议', count: 98 },
          { topic: '材质对比', count: 76 },
          { topic: '尺寸规划', count: 54 },
        ],
      };
    }
  },
};
