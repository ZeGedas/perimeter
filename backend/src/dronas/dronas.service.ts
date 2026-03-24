import { Injectable } from '@nestjs/common';
import { CreateDronasDto } from './dto/create-dronas.dto';
import { UpdateDronasDto } from './dto/update-dronas.dto';

@Injectable()
export class DronasService {
  create(createDronasDto: CreateDronasDto) {
    return 'This action adds a new drona';
  }

  findAll() {
    return `This action returns all dronas`;
  }

  findOne(id: number) {
    return `This action returns a #${id} drona`;
  }

  update(id: number, updateDronasDto: UpdateDronasDto) {
    return `This action updates a #${id} drona`;
  }

  remove(id: number) {
    return `This action removes a #${id} drona`;
  }
}
