import api from './api';
import type { ChatRequest, Message, Reference } from '@/types/chat';
import { mockConversations, welcomeMessage } from '@/data/mockChat';

export const chatService = {
  async sendMessageStream(
    request: ChatRequest,
    onMessage: (content: string) => void,
    onReference: (refs: Reference[]) => void,
    onComplete: () => void,
    onError: (error: Error) => void
  ): Promise<void> {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL || '/api'}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('auth_token')}`,
        },
        body: JSON.stringify({ ...request, stream: true }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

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
              if (parsed.choices?.[0]?.delta?.content) {
                onMessage(parsed.choices[0].delta.content);
              }
              if (parsed.choices?.[0]?.references) {
                onReference(parsed.choices[0].references);
              }
            } catch {
              // ignore parse errors
            }
          }
        }
      }
      onComplete();
    } catch (error) {
      onError(error as Error);
    }
  },

  async getConversationHistory(_conversationId: string): Promise<Message[]> {
    // Mock implementation - in production, call real API
    const conv = mockConversations.find(c => c.id === _conversationId);
    return conv?.messages || [];
  },

  async createConversation(title?: string): Promise<string> {
    // Mock implementation
    return `conv_${Date.now()}`;
  },

  async getConversations(): Promise<typeof mockConversations> {
    // Mock implementation
    return mockConversations;
  },

  getWelcomeMessage(): Message {
    return welcomeMessage;
  },
};
