
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsEnum,
} from 'class-validator';

import { Category } from '@prisma/client';

export class CreateDesignDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsEnum(Category)
  category: Category;

  @IsOptional()
  @IsString()
  imageUrl?: string;
}
