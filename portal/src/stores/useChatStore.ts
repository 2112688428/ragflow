import { create } from 'zustand';
import type { Conversation, Message } from '@/types/chat';
import { chatService } from '@/services/chatService';

interface ChatState {
  currentConversationId: string | null;
  conversations: Conversation[];
  isLoading: boolean;
  error: string | null;

  setCurrentConversation: (id: string | null) => void;
  addMessage: (conversationId: string, message: Message) => void;
  updateMessage: (conversationId: string, messageId: string, updates: Partial<Message>) => void;
  createConversation: (title?: string) => string;
  loadConversations: () => Promise<void>;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  getCurrentConversation: () => Conversation | undefined;
  getMessagesForCurrentConversation: () => Message[];
}

export const useChatStore = create<ChatState>((set, get) => ({
  currentConversationId: null,
  conversations: [],
  isLoading: false,
  error: null,

  setCurrentConversation: (id) => set({ currentConversationId: id }),

  addMessage: (conversationId, message) =>
    set((state) => ({
      conversations: state.conversations.map((conv) =>
        conv.id === conversationId
          ? { ...conv, messages: [...conv.messages, message], updated_at: new Date().toISOString() }
          : conv
      ),
    })),

  updateMessage: (conversationId, messageId, updates) =>
    set((state) => ({
      conversations: state.conversations.map((conv) =>
        conv.id === conversationId
          ? {
              ...conv,
              messages: conv.messages.map((msg) =>
                msg.id === messageId ? { ...msg, ...updates } : msg
              ),
            }
          : conv
      ),
    })),

  createConversation: (title) => {
    const id = `conv_${Date.now()}`;
    const newConv: Conversation = {
      id,
      title: title || '新对话',
      messages: [],
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    set((state) => ({
      conversations: [newConv, ...state.conversations],
      currentConversationId: id,
    }));
    return id;
  },

  loadConversations: async () => {
    set({ isLoading: true });
    try {
      const data = await chatService.getConversations();
      set({ conversations: data, isLoading: false });
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false });
    }
  },

  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),

  getCurrentConversation: () => {
    const state = get();
    return state.conversations.find(c => c.id === state.currentConversationId);
  },

  getMessagesForCurrentConversation: () => {
    const state = get();
    const conv = state.conversations.find(c => c.id === state.currentConversationId);
    return conv?.messages || [];
  },
}));
