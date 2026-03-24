import { PartialType } from '@nestjs/mapped-types';
import { CreateNaudotojaDto } from './create-naudotoja.dto';

export class UpdateNaudotojaDto extends PartialType(CreateNaudotojaDto) {}
