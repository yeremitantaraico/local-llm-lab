import { getApiUrl } from '../../../shared/config/api';
import type { ChatApiMessage, ChatApiResponse } from '../types/message';

export async function sendChatMessage(
  messages: ChatApiMessage[],
): Promise<ChatApiResponse> {
  const response = await fetch(getApiUrl('/chat'), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ messages }),
  });

  if (!response.ok) {
    let errorMessage = 'No se pudo obtener respuesta del asistente.';

    try {
      const errorBody = (await response.json()) as {
        message?: string | string[];
      };

      if (typeof errorBody.message === 'string') {
        errorMessage = errorBody.message;
      } else if (Array.isArray(errorBody.message)) {
        errorMessage = errorBody.message.join(', ');
      }
    } catch {
      errorMessage = `Error del servidor (${response.status}).`;
    }

    throw new Error(errorMessage);
  }

  return (await response.json()) as ChatApiResponse;
}
