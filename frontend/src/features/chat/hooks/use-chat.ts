import { useCallback, useState } from 'react';
import { sendChatMessage } from '../api/send-message';
import type { ChatMessage } from '../types/message';
import { createMessageTimestamp } from '../utils/format-time';

function createMessageId(): string {
  return crypto.randomUUID();
}

const welcomeMessage: ChatMessage = {
  id: createMessageId(),
  role: 'assistant',
  content:
    'Hola, soy tu asistente virtual. Escribe tu consulta y te ayudaré en lo que necesites.',
  sentAt: createMessageTimestamp(),
};

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([welcomeMessage]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(async () => {
    const trimmedInput = input.trim();

    if (!trimmedInput || isLoading) {
      return;
    }

    const userMessage: ChatMessage = {
      id: createMessageId(),
      role: 'user',
      content: trimmedInput,
      sentAt: createMessageTimestamp(),
    };

    const nextMessages = [...messages, userMessage];

    setMessages(nextMessages);
    setInput('');
    setError(null);
    setIsLoading(true);

    try {
      const payload = nextMessages
        .filter((message) => message.role !== 'system')
        .map(({ role, content }) => ({ role, content }));

      const response = await sendChatMessage(payload);

      setMessages((current) => [
        ...current,
        {
          id: createMessageId(),
          role: response.data.message.role,
          content: response.data.message.content,
          sentAt: createMessageTimestamp(),
        },
      ]);
    } catch (requestError) {
      const message =
        requestError instanceof Error
          ? requestError.message
          : 'Ocurrió un error inesperado.';

      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading, messages]);

  return {
    messages,
    input,
    isLoading,
    error,
    setInput,
    sendMessage,
  };
}
