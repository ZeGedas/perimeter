import { PartialType } from '@nestjs/mapped-types';
import { CreateTeritorijaDto } from './create-teritorija.dto';

export class UpdateTeritorijaDto extends PartialType(CreateTeritorijaDto) {}
