import { PartialType } from '@nestjs/mapped-types';
import { CreatePranesimaDto } from './create-pranesima.dto';

export class UpdatePranesimaDto extends PartialType(CreatePranesimaDto) {}
