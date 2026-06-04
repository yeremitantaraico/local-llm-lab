import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppService {
  constructor(private readonly configService: ConfigService) {}

  getApiStatus() {
    return {
      status: 'success',
      data: {
        name: this.configService.get<string>('API_NAME', 'Local LLM Lab'),
        description: this.configService.get<string>(
          'API_DESCRIPTION',
          'Local LLM lab API',
        ),
        version: this.configService.get<string>('API_VERSION', '1.0.0'),
        endpoints: {
          health: '/api/health',
          chat: 'POST /api/chat',
        },
      },
    };
  }
}
