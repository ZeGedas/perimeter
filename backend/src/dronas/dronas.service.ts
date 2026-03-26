import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Dronas } from './entities/dronas.entity';
import { CreateDronasDto } from './dto/create-dronas.dto';
import { UpdateDronasDto } from './dto/update-dronas.dto';

@Injectable()
export class DronasService {
  constructor(
    @InjectRepository(Dronas)
    private dronasRepository: Repository<Dronas>,
  ) {}

  async create(createDronasDto: CreateDronasDto): Promise<Dronas> {
    const newDronas = this.dronasRepository.create(createDronasDto);
    return await this.dronasRepository.save(newDronas);
  }

  async findAll(): Promise<Dronas[]> {
    return await this.dronasRepository.find({ 
      relations: ['busena'],
    });
  }

  async findByUserId(userId: number): Promise<Dronas[]> {
    const dronas = await this.dronasRepository.findOne({
      where: { fk_naudotojas: userId },
      relations: ['busena'],
    });

    if (!dronas) {
      throw new NotFoundException(`Šis naudotojas neturi priskirto drono`);
    }
    return [dronas];
  }

  async findOne(id: number): Promise<Dronas> {
    const dronas = await this.dronasRepository.findOne({
      where: { dronoID: id },
      relations: ['busena'],
    });

    if (!dronas) {
      throw new NotFoundException(`Drona with ID ${id} nerastas`);
    }
    return dronas;
  }

  async update(id: number, updateDronasDto: UpdateDronasDto): Promise<Dronas> {
    const dronas = await this.findOne(id);

    const updatedDronas = Object.assign(dronas, updateDronasDto);
    return await this.dronasRepository.save(updatedDronas);
  }

  async remove(id: number): Promise<void> {
    const result = await this.dronasRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Dronas su ID ${id} nerastas`);
    }
  }
}