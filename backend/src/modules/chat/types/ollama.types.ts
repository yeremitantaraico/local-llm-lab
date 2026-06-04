export type OllamaChatRole = 'user' | 'assistant' | 'system';

export interface OllamaChatMessage {
  role: OllamaChatRole;
  content: string;
}

export interface OllamaModelOptions {
  temperature?: number;
  top_p?: number;
  top_k?: number;
  num_predict?: number;
  repeat_penalty?: number;
  seed?: number;
  num_ctx?: number;
}

export interface OllamaChatRequest {
  model: string;
  messages: OllamaChatMessage[];
  stream: boolean;
  system?: string;
  keep_alive?: string;
  options?: OllamaModelOptions;
}

export interface OllamaChatResponse {
  model: string;
  message: OllamaChatMessage;
  done: boolean;
}
