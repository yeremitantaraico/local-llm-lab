import {
  BadGatewayException,
  Injectable,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { buildOllamaChatRequest } from './config/ollama-config';
import { ChatMessageDto } from './dto/chat-message.dto';
import { OllamaChatResponse } from './types/ollama.types';

@Injectable()
export class ChatService {
  constructor(private readonly configService: ConfigService) {}

  async sendMessage(messages: ChatMessageDto[]) {
    const baseUrl = this.configService.get<string>('OLLAMA_BASE_URL');
    const model = this.configService.get<string>('OLLAMA_MODEL');

    if (!baseUrl || !model) {
      throw new ServiceUnavailableException(
        'La configuración del LLM local no está disponible.',
      );
    }

    const payload = buildOllamaChatRequest(this.configService, messages);
    const endpoint = `${baseUrl.replace(/\/$/, '')}/api/chat`;

    let response: Response;

    try {
      response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
    } catch {
      throw new ServiceUnavailableException(
        'No se pudo conectar con el LLM local. Verifica que Ollama esté en ejecución.',
      );
    }

    if (!response.ok) {
      const errorBody = await response.text();

      throw new BadGatewayException(
        `El LLM local respondió con un error (${response.status}). ${errorBody}`,
      );
    }

    const stream =
      this.configService.get<string>('OLLAMA_STREAM', 'false') === 'true';

    if (stream) {
      throw new BadGatewayException(
        'OLLAMA_STREAM=true requiere soporte de streaming en el backend; usa false por ahora.',
      );
    }

    const data = (await response.json()) as OllamaChatResponse;

    return {
      model: data.model,
      message: data.message,
      done: data.done,
    };
  }
}
