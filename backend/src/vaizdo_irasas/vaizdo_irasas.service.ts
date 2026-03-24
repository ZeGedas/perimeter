import { Injectable } from '@nestjs/common';
import { CreateVaizdoIrasaDto } from './dto/create-vaizdo_irasa.dto';
import { UpdateVaizdoIrasaDto } from './dto/update-vaizdo_irasa.dto';

@Injectable()
export class VaizdoIrasasService {
  create(createVaizdoIrasaDto: CreateVaizdoIrasaDto) {
    return 'This action adds a new vaizdoIrasa';
  }

  findAll() {
    return `This action returns all vaizdoIrasas`;
  }

  findOne(id: number) {
    return `This action returns a #${id} vaizdoIrasa`;
  }

  update(id: number, updateVaizdoIrasaDto: UpdateVaizdoIrasaDto) {
    return `This action updates a #${id} vaizdoIrasa`;
  }

  remove(id: number) {
    return `This action removes a #${id} vaizdoIrasa`;
  }
}
