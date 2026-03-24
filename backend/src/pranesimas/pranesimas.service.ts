import { Injectable } from '@nestjs/common';
import { CreatePranesimaDto } from './dto/create-pranesima.dto';
import { UpdatePranesimaDto } from './dto/update-pranesima.dto';

@Injectable()
export class PranesimasService {
  create(createPranesimaDto: CreatePranesimaDto) {
    return 'This action adds a new pranesima';
  }

  findAll() {
    return `This action returns all pranesimas`;
  }

  findOne(id: number) {
    return `This action returns a #${id} pranesima`;
  }

  update(id: number, updatePranesimaDto: UpdatePranesimaDto) {
    return `This action updates a #${id} pranesima`;
  }

  remove(id: number) {
    return `This action removes a #${id} pranesima`;
  }
}
