import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateNaudotojaDto } from './dto/create-naudotoja.dto';
import { UpdateNaudotojaDto } from './dto/update-naudotoja.dto';
import { Naudotojas } from './entities/naudotojas.entity';

@Injectable()
export class NaudotojasService {
  constructor(
    @InjectRepository(Naudotojas)
    private readonly naudotojasRepository: Repository<Naudotojas>,
  ) {}

  async create(createNaudotojaDto: CreateNaudotojaDto) {
    const naudotojas = this.naudotojasRepository.create(createNaudotojaDto);
    return await this.naudotojasRepository.save(naudotojas);
  }

  /*async findAll() {
    return await this.naudotojasRepository.find({
      relations: ['role', 'teritorija'],
    });
  }

  async findOne(id: number) {
    const naudotojas = await this.naudotojasRepository.findOne({
      where: { vartotojoID: id },
      relations: ['role', 'teritorija'],
    });

    if (!naudotojas) {
      throw new NotFoundException(`Naudotojas su ID ${id} nerastas`);
    }

    return naudotojas;
  }*/

  async findAll() {
      return await this.naudotojasRepository.find();
    }

  async findOne(id: number) {
    const naudotojas = await this.naudotojasRepository.findOne({
      where: { vartotojoID: id },
    });

    if (!naudotojas) {
      throw new NotFoundException(`Naudotojas su ID ${id} nerastas`);
    }

    return naudotojas;
  }

  async findByEmail(email: string) {
    return await this.naudotojasRepository.findOne({
      where: { el_pastas: email },
    });
  }

  async update(id: number, updateNaudotojaDto: UpdateNaudotojaDto) {
    await this.findOne(id);
    await this.naudotojasRepository.update({ vartotojoID: id }, updateNaudotojaDto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const naudotojas = await this.findOne(id);
    await this.naudotojasRepository.remove(naudotojas);
    return { message: `Naudotojas su ID ${id} ištrintas` };
  }

  async save(user: Naudotojas) {
    return await this.naudotojasRepository.save(user);
  }

  async findByResetToken(token: string) {
    return await this.naudotojasRepository.findOne({
      where: { resetPasswordToken: token },
    });
  }
}
