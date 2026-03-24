import { PartialType } from '@nestjs/mapped-types';
import { CreateDronoBusenaDto } from './create-drono_busena.dto';

export class UpdateDronoBusenaDto extends PartialType(CreateDronoBusenaDto) {}
