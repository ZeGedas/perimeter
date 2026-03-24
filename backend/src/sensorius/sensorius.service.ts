import { Injectable } from '@nestjs/common';
import { CreateSensoriusDto } from './dto/create-sensorius.dto';
import { UpdateSensoriusDto } from './dto/update-sensorius.dto';

@Injectable()
export class SensoriusService {
  create(createSensoriusDto: CreateSensoriusDto) {
    return 'This action adds a new sensorius';
  }

  findAll() {
    return `This action returns all sensorius`;
  }

  findOne(id: number) {
    return `This action returns a #${id} sensorius`;
  }

  update(id: number, updateSensoriusDto: UpdateSensoriusDto) {
    return `This action updates a #${id} sensorius`;
  }

  remove(id: number) {
    return `This action removes a #${id} sensorius`;
  }
}
