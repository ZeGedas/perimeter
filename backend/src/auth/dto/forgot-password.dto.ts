import { IsEmail } from 'class-validator';

export class ForgotPasswordDto {
  @IsEmail()
  el_pastas: string;
}