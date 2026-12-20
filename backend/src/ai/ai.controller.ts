import {
  Body,
  Controller,
  Post,
  UseGuards,
} from '@nestjs/common';

import { AiService } from './ai.service.js';
import { SuggestPriorityDto, GenerateDescriptionDto } from './dto/suggest-priority.dto.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';

@Controller('ai')
@UseGuards(JwtAuthGuard)
export class AiController {
  constructor(
    private readonly aiService: AiService,
  ) {}

  @Post('suggest-priority')
  suggestPriority(
    @Body() dto: SuggestPriorityDto,
  ) {
    return this.aiService.suggestPriority(dto);
  }

  @Post('generate-description')
  generateDescription(
    @Body() dto: GenerateDescriptionDto,
  ) {
    return this.aiService.generateDescription(dto);
  }
}
