import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @IsEmail()
  el_pastas: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  slaptazodis: string;
}
