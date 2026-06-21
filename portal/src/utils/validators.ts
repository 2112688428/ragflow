import { CHAT_CONSTANTS } from '@/constants/chat';

export function validateMessage(content: string): { valid: boolean; error?: string } {
  if (!content.trim()) {
    return { valid: false, error: '请输入内容' };
  }
  if (content.length > CHAT_CONSTANTS.MAX_MESSAGE_LENGTH) {
    return { valid: false, error: `内容不能超过${CHAT_CONSTANTS.MAX_MESSAGE_LENGTH}个字符` };
  }
  return { valid: true };
}

export function validateEmail(email: string): { valid: boolean; error?: string } {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.trim()) {
    return { valid: false, error: '请输入邮箱地址' };
  }
  if (!emailRegex.test(email)) {
    return { valid: false, error: '请输入有效的邮箱地址' };
  }
  return { valid: true };
}

export function validatePhone(phone: string): { valid: boolean; error?: string } {
  const phoneRegex = /^1[3-9]\d{9}$/;
  if (!phone.trim()) {
    return { valid: false, error: '请输入手机号码' };
  }
  if (!phoneRegex.test(phone)) {
    return { valid: false, error: '请输入有效的手机号码' };
  }
  return { valid: true };
}

export function validateRequired(value: string, fieldName: string): { valid: boolean; error?: string } {
  if (!value.trim()) {
    return { valid: false, error: `请输入${fieldName}` };
  }
  return { valid: true };
}
