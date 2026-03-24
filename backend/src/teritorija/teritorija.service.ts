import { Injectable } from '@nestjs/common';
import { CreateTeritorijaDto } from './dto/create-teritorija.dto';
import { UpdateTeritorijaDto } from './dto/update-teritorija.dto';

@Injectable()
export class TeritorijaService {
  create(createTeritorijaDto: CreateTeritorijaDto) {
    return 'This action adds a new teritorija';
  }

  findAll() {
    return `This action returns all teritorija`;
  }

  findOne(id: number) {
    return `This action returns a #${id} teritorija`;
  }

  update(id: number, updateTeritorijaDto: UpdateTeritorijaDto) {
    return `This action updates a #${id} teritorija`;
  }

  remove(id: number) {
    return `This action removes a #${id} teritorija`;
  }
}
