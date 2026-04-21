import { Injectable } from '@nestjs/common';
import { CreateSensoriusDto } from './dto/create-sensorius.dto';
import { UpdateSensoriusDto } from './dto/update-sensorius.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Sensorius } from './entities/sensorius.entity';

@Injectable()
export class SensoriusService {
  constructor(
    @InjectRepository(Sensorius)
    private readonly sensoriusRepository: Repository<Sensorius>
  ) {}

  create(createSensoriusDto: CreateSensoriusDto) {
    return 'This action adds a new sensorius';
  }

  findAll() {
    return this.sensoriusRepository.find({ relations: ['statusas'] });
  }

  async updateStatus(id: number, statusasId: number) {
    return await this.sensoriusRepository.update(id, { fk_statusas: statusasId });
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
