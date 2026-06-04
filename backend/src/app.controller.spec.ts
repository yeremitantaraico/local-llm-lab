import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        AppService,
        {
          provide: ConfigService,
          useValue: {
            get: (key: string, defaultValue?: string) => defaultValue,
          },
        },
      ],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('root', () => {
    it('should return API status', () => {
      const result = appController.getRoot();

      expect(result.status).toBe('success');
      expect(result.data.name).toBe('Local LLM Lab');
      expect(result.data.endpoints).toEqual({
        health: '/api/health',
        chat: 'POST /api/chat',
      });
    });
  });
});
