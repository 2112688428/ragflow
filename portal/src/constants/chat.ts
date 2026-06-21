export const CHAT_CONSTANTS = {
  MAX_MESSAGE_LENGTH: 2000,
  TYPING_DELAY: 30,
  STREAM_TIMEOUT: 60000,
  MAX_CONVERSATIONS_PER_USER: 50,
  DEFAULT_TEMPERATURE: 0.7,
  MAX_TOKENS: 2048,
  QUICK_QUESTIONS_LIMIT: 6,
} as const;

export const MESSAGE_ROLES = {
  USER: 'user',
  ASSISTANT: 'assistant',
  SYSTEM: 'system',
} as const;

export const PARSE_STATUS_LABELS = {
  pending: '等待解析',
  parsing: '解析中',
  success: '解析成功',
  failed: '解析失败',
} as const;
