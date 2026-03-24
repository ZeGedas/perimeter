import { PartialType } from '@nestjs/mapped-types';
import { CreateIvykiDto } from './create-ivyki.dto';

export class UpdateIvykiDto extends PartialType(CreateIvykiDto) {}
