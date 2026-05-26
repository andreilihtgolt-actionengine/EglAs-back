import {
  IsNotEmpty,
  IsNumberString,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  title!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsString()
  @IsNumberString({ no_symbols: true })
  price!: string;

  @IsOptional()
  @IsString()
  imageUrl?: string;
}
