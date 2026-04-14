import { IsEmail, IsNotEmpty } from 'class-validator';

export class CreateEmailRecipientDto {
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsNotEmpty()
  role: string;
}