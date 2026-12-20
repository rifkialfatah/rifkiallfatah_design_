import {
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class SuggestPriorityDto {
  @IsString()
  @MinLength(3)
  @MaxLength(200)
  title: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;
}

export class GenerateDescriptionDto {
  @IsString()
  @IsNotEmpty({ message: 'Deskripsi tidak boleh kosong' })
  @MinLength(10, {
    message: 'Deskripsi minimal 10 karakter',
  })
  @MaxLength(1000, {
    message: 'Deskripsi maksimal 1000 karakter',
  })
  description: string;
}
