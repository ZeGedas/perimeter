import { PartialType } from '@nestjs/mapped-types';
import { CreateVaizdoIrasaDto } from './create-vaizdo_irasa.dto';

export class UpdateVaizdoIrasaDto extends PartialType(CreateVaizdoIrasaDto) {}
