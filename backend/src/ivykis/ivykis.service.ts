import { Injectable } from '@nestjs/common';
import { CreateIvykiDto } from './dto/create-ivyki.dto';
import { UpdateIvykiDto } from './dto/update-ivyki.dto';

@Injectable()
export class IvykisService {
  create(createIvykiDto: CreateIvykiDto) {
    return 'This action adds a new ivyki';
  }

  findAll() {
    return `This action returns all ivykis`;
  }

  findOne(id: number) {
    return `This action returns a #${id} ivyki`;
  }

  update(id: number, updateIvykiDto: UpdateIvykiDto) {
    return `This action updates a #${id} ivyki`;
  }

  remove(id: number) {
    return `This action removes a #${id} ivyki`;
  }
}
