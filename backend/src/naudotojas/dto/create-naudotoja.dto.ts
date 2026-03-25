import {
  IsEmail,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateNaudotojaDto {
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
  @MinLength(6)
  slaptazodis: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  tel_numeris?: string;

  @IsInt()
  fk_role: number;

  @IsOptional()
  @IsInt()
  fk_teritorija?: number;
}
