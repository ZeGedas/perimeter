import { Injectable } from '@nestjs/common';
import { CreateNaudotojaDto } from './dto/create-naudotoja.dto';
import { UpdateNaudotojaDto } from './dto/update-naudotoja.dto';

@Injectable()
export class NaudotojasService {
  create(createNaudotojaDto: CreateNaudotojaDto) {
    return 'This action adds a new naudotoja';
  }

  findAll() {
    return `This action returns all naudotojas`;
  }

  findOne(id: number) {
    return `This action returns a #${id} naudotoja`;
  }

  update(id: number, updateNaudotojaDto: UpdateNaudotojaDto) {
    return `This action updates a #${id} naudotoja`;
  }

  remove(id: number) {
    return `This action removes a #${id} naudotoja`;
  }
}
