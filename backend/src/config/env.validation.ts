import { plainToInstance } from 'class-transformer';
import {
  IsBooleanString,
  IsNotEmpty,
  IsNumberString,
  IsOptional,
  IsString,
  validateSync,
} from 'class-validator';

class EnvironmentVariables {
  @IsOptional()
  @IsString()
  NODE_ENV?: string;

  @IsNumberString()
  PORT!: string;

  @IsOptional()
  @IsString()
  API_NAME?: string;

  @IsOptional()
  @IsString()
  API_DESCRIPTION?: string;

  @IsOptional()
  @IsString()
  API_VERSION?: string;

  @IsOptional()
  @IsString()
  TZ?: string;

  @IsNotEmpty()
  @IsString()
  OLLAMA_BASE_URL!: string;

  @IsNotEmpty()
  @IsString()
  OLLAMA_MODEL!: string;

  @IsOptional()
  @IsBooleanString()
  OLLAMA_STREAM?: string;

  @IsOptional()
  @IsString()
  OLLAMA_SYSTEM_PROMPT?: string;

  @IsOptional()
  @IsString()
  OLLAMA_KEEP_ALIVE?: string;

  @IsOptional()
  @IsString()
  OLLAMA_TEMPERATURE?: string;

  @IsOptional()
  @IsString()
  OLLAMA_TOP_P?: string;

  @IsOptional()
  @IsString()
  OLLAMA_TOP_K?: string;

  @IsOptional()
  @IsString()
  OLLAMA_NUM_PREDICT?: string;

  @IsOptional()
  @IsString()
  OLLAMA_REPEAT_PENALTY?: string;

  @IsOptional()
  @IsString()
  OLLAMA_SEED?: string;

  @IsOptional()
  @IsString()
  OLLAMA_NUM_CTX?: string;
}

export function validateEnv(config: Record<string, unknown>) {
  const validated = plainToInstance(EnvironmentVariables, config, {
    enableImplicitConversion: true,
  });

  const errors = validateSync(validated, {
    skipMissingProperties: false,
  });

  if (errors.length > 0) {
    throw new Error(errors.toString());
  }

  return validated;
}
