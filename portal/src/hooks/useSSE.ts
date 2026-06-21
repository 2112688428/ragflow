import { useRef, useState, useCallback, useEffect } from 'react';

interface UseSSEOptions {
  url: string;
  payload?: Record<string, unknown>;
  onMessage: (data: unknown) => void;
  onError?: (error: Error) => void;
  onComplete?: () => void;
  enabled?: boolean;
}

export function useSSE({
  url,
  payload,
  onMessage,
  onError,
  onComplete,
  enabled = true,
}: UseSSEOptions) {
  const [isConnected, setIsConnected] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  const connect = useCallback(async () => {
    if (!enabled) return;

    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      setIsConnected(true);
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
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
              onComplete?.();
              return;
            }
            try {
              onMessage(JSON.parse(data));
            } catch {
              // ignore parse errors
            }
          }
        }
      }
      onComplete?.();
    } catch (error) {
      if ((error as Error).name !== 'AbortError') {
        onError?.(error as Error);
      }
    } finally {
      setIsConnected(false);
    }
  }, [url, payload, onMessage, onError, onComplete, enabled]);

  const disconnect = useCallback(() => {
    abortControllerRef.current?.abort();
    setIsConnected(false);
  }, []);

  useEffect(() => {
    return () => {
      disconnect();
    };
  }, [disconnect]);

  return {
    connect,
    disconnect,
    isConnected,
  };
}
