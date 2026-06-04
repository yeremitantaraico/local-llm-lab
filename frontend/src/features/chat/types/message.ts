export type ChatRole = 'user' | 'assistant' | 'system';

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  sentAt: string;
}

export interface ChatApiMessage {
  role: ChatRole;
  content: string;
}

export interface ChatApiResponse {
  status: string;
  data: {
    model: string;
    message: ChatApiMessage;
    done: boolean;
  };
}
