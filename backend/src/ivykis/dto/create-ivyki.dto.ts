import { IsInt, IsOptional, IsString } from 'class-validator';

export class CreateIvykiDto {
  @IsOptional()
  pradzios_laikas?: Date;

  @IsOptional()
  pabaigos_laikas?: Date;

  @IsOptional()
  @IsString()
  koordinates?: string;

  @IsInt()
  fk_sensorius: number;

  @IsOptional()
  @IsInt()
  fk_dronas?: number;
}