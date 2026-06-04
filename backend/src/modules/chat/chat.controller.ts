import { Body, Controller, Post } from '@nestjs/common';
import { ChatService } from './chat.service';
import { ChatRequestDto } from './dto/chat-request.dto';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post()
  async createChat(@Body() body: ChatRequestDto) {
    const result = await this.chatService.sendMessage(body.messages);

    return {
      status: 'success',
      data: result,
    };
  }
}
