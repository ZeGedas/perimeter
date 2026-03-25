import {
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class RegisterDto {
  @IsOptional()
  @IsString()
  @MaxLength(100)
  vardas?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  pavarde?: string;

  @IsEmail()
  el_pastas: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  slaptazodis: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  tel_numeris?: string;

  @IsOptional()
  @IsInt()
  fk_role?: number;

  @IsOptional()
  @IsInt()
  fk_teritorija?: number;
}
