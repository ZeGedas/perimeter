import { PartialType } from '@nestjs/mapped-types';
import { CreateSensoriusDto } from './create-sensorius.dto';

export class UpdateSensoriusDto extends PartialType(CreateSensoriusDto) {}
