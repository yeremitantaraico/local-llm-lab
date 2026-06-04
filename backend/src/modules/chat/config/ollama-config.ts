import { ConfigService } from '@nestjs/config';
import { ChatMessageDto } from '../dto/chat-message.dto';
import {
  OllamaChatRequest,
  OllamaModelOptions,
} from '../types/ollama.types';

function parseOptionalNumber(value: string | undefined): number | undefined {
  if (value === undefined || value.trim() === '') {
    return undefined;
  }

  const parsed = Number(value);

  return Number.isFinite(parsed) ? parsed : undefined;
}

function parseOptionalInteger(value: string | undefined): number | undefined {
  const parsed = parseOptionalNumber(value);

  if (parsed === undefined) {
    return undefined;
  }

  return Number.isInteger(parsed) ? parsed : undefined;
}

function buildModelOptions(
  configService: ConfigService,
): OllamaModelOptions | undefined {
  const options: OllamaModelOptions = {
    temperature: parseOptionalNumber(
      configService.get<string>('OLLAMA_TEMPERATURE'),
    ),
    top_p: parseOptionalNumber(configService.get<string>('OLLAMA_TOP_P')),
    top_k: parseOptionalInteger(configService.get<string>('OLLAMA_TOP_K')),
    num_predict: parseOptionalInteger(
      configService.get<string>('OLLAMA_NUM_PREDICT'),
    ),
    repeat_penalty: parseOptionalNumber(
      configService.get<string>('OLLAMA_REPEAT_PENALTY'),
    ),
    seed: parseOptionalInteger(configService.get<string>('OLLAMA_SEED')),
    num_ctx: parseOptionalInteger(configService.get<string>('OLLAMA_NUM_CTX')),
  };

  const definedOptions = Object.fromEntries(
    Object.entries(options).filter(([, value]) => value !== undefined),
  ) as OllamaModelOptions;

  return Object.keys(definedOptions).length > 0 ? definedOptions : undefined;
}

export function buildOllamaChatRequest(
  configService: ConfigService,
  messages: ChatMessageDto[],
): OllamaChatRequest {
  const model = configService.get<string>('OLLAMA_MODEL');
  const stream =
    configService.get<string>('OLLAMA_STREAM', 'false') === 'true';
  const systemPrompt = configService.get<string>('OLLAMA_SYSTEM_PROMPT');
  const keepAlive = configService.get<string>('OLLAMA_KEEP_ALIVE');
  const options = buildModelOptions(configService);

  const payload: OllamaChatRequest = {
    model: model ?? '',
    messages,
    stream,
  };

  if (systemPrompt?.trim()) {
    payload.system = systemPrompt.trim();
  }

  if (keepAlive?.trim()) {
    payload.keep_alive = keepAlive.trim();
  }

  if (options) {
    payload.options = options;
  }

  return payload;
}
