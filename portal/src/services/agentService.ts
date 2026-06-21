import api from './api';
import type { Agent } from '@/types/agent';
import { mockAgents } from '@/data/mockAgents';

export const agentService = {
  async getList(): Promise<Agent[]> {
    try {
      return await api.get('/agents');
    } catch {
      return mockAgents.filter(a => a.is_public);
    }
  },

  async getDetail(id: string): Promise<Agent | undefined> {
    try {
      return await api.get(`/agents/${id}`);
    } catch {
      return mockAgents.find(a => a.id === id);
    }
  },

  async chatWithAgent(
    agentId: string,
    question: string,
    onMessage: (content: string) => void,
    onComplete: () => void,
    onError: (error: Error) => void
  ): Promise<void> {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL || '/api'}/agents/${agentId}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question, stream: true }),
      });

      const reader = response.body?.getReader();
      if (!reader) throw new Error('No response body');

      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') {
              onComplete();
              return;
            }
            try {
              const parsed = JSON.parse(data);
              if (parsed.content) {
                onMessage(parsed.content);
              }
            } catch {
              // ignore
            }
          }
        }
      }
      onComplete();
    } catch (error) {
      onError(error as Error);
    }
  },
};
