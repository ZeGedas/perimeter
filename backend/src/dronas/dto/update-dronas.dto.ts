import { PartialType } from '@nestjs/mapped-types';
import { CreateDronasDto } from './create-dronas.dto';

export class UpdateDronasDto extends PartialType(CreateDronasDto) {}
