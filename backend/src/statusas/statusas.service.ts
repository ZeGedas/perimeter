import { Injectable } from '@nestjs/common';
import { CreateStatusaDto } from './dto/create-statusa.dto';
import { UpdateStatusaDto } from './dto/update-statusa.dto';

@Injectable()
export class StatusasService {
  create(createStatusaDto: CreateStatusaDto) {
    return 'This action adds a new statusa';
  }

  findAll() {
    return `This action returns all statusas`;
  }

  findOne(id: number) {
    return `This action returns a #${id} statusa`;
  }

  update(id: number, updateStatusaDto: UpdateStatusaDto) {
    return `This action updates a #${id} statusa`;
  }

  remove(id: number) {
    return `This action removes a #${id} statusa`;
  }
}
