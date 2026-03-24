import { Injectable } from '@nestjs/common';
import { CreateDronoBusenaDto } from './dto/create-drono_busena.dto';
import { UpdateDronoBusenaDto } from './dto/update-drono_busena.dto';

@Injectable()
export class DronoBusenaService {
  create(createDronoBusenaDto: CreateDronoBusenaDto) {
    return 'This action adds a new dronoBusena';
  }

  findAll() {
    return `This action returns all dronoBusena`;
  }

  findOne(id: number) {
    return `This action returns a #${id} dronoBusena`;
  }

  update(id: number, updateDronoBusenaDto: UpdateDronoBusenaDto) {
    return `This action updates a #${id} dronoBusena`;
  }

  remove(id: number) {
    return `This action removes a #${id} dronoBusena`;
  }
}
