
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';

import { DesignsService } from './designs.service.js';
import { CreateDesignDto } from './dto/create-design.dto.js';
import { UpdateDesignDto } from './dto/update-design.dto.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';

@Controller('designs')
export class DesignsController {
  constructor(private readonly designsService: DesignsService) {}

  // Publik: melihat semua desain
  @Get()
  findAll() {
    return this.designsService.findAll();
  }

  // Publik: melihat detail desain
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.designsService.findOne(id);
  }

  // Privat: menambahkan desain
  @Post()
  @UseGuards(JwtAuthGuard)
  create(@Body() createDesignDto: CreateDesignDto) {
    return this.designsService.create(createDesignDto);
  }

  // Privat: mengedit desain
  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  update(
    @Param('id') id: string,
    @Body() updateDesignDto: UpdateDesignDto,
  ) {
    return this.designsService.update(id, updateDesignDto);
  }

  // Privat: menghapus desain
  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string) {
    return this.designsService.remove(id);
  }
}
