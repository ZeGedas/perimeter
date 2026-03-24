import { PartialType } from '@nestjs/mapped-types';
import { CreateStatusaDto } from './create-statusa.dto';

export class UpdateStatusaDto extends PartialType(CreateStatusaDto) {}
