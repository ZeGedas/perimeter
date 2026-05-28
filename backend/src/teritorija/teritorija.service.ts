import { Injectable, NotFoundException} from '@nestjs/common';
import { CreateTeritorijaDto } from './dto/create-teritorija.dto';
import { UpdateTeritorijaDto } from './dto/update-teritorija.dto';
import { Teritorija } from './entities/teritorija.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Sensorius } from '../sensorius/entities/sensorius.entity';

@Injectable()
export class TeritorijaService {
  constructor(
    @InjectRepository(Teritorija)
    private readonly teritorijaRepository: Repository<Teritorija>,
    @InjectRepository(Sensorius)
    private readonly sensoriusRepository: Repository<Sensorius>,
  ) {}

  async upsertTeritorija(dto: any, userId: number) {
    let teritorija = await this.teritorijaRepository.findOne({ 
      where: { fk_naudotojas: userId } 
    });

    if (!teritorija) {
      teritorija = this.teritorijaRepository.create({
        fk_naudotojas: userId,
        pavadinimas: dto.pavadinimas || 'Mano Sklypas',
      });
    } else {
      teritorija.fk_naudotojas = userId;
    }

    teritorija.house_top = dto.house.top;
    teritorija.house_left = dto.house.left;
    teritorija.plotas = dto.plotas || 0;
    teritorija.perimetro_ilgis = dto.perimetro_ilgis || 0;

    const savedTeritorija = await this.teritorijaRepository.save(teritorija);

    await this.sensoriusRepository.delete({ fk_teritorija: savedTeritorija.teritorijosID });

    if (dto.sensors && dto.sensors.length > 0) {
      const sensoriaiToSave = dto.sensors.map((s: any) => ({
        pavadinimas: s.label,
        top: s.top,
        left: s.left,
        side: s.side,
        fk_teritorija: savedTeritorija.teritorijosID,
        tipas: s.tipas || 'PIR Daviklis',
        fk_statusas: 1,
        tuyaDeviceId: s.tuyaDeviceId,
      }));

      try {
        await this.sensoriusRepository.save(sensoriaiToSave);
      } catch (error) {
        console.error('Klaida išsaugant sensorius:', error);
        throw new Error('Nepavyko išsaugoti sensorių');
      }
    }

    return this.findOneWithSensors(savedTeritorija.teritorijosID);
  }

  async findAll() {
    return await this.teritorijaRepository.find({ relations: ['sensoriai'] });
  }

  async findOneWithSensors(id: number) {
    return await this.teritorijaRepository.findOne({
      where: { teritorijosID: id },
      relations: ['sensoriai'],
    });
  }

  async findOne(id: number) {
    return await this.teritorijaRepository.findOne({ where: { teritorijosID: id } });
  }

  async update(id: number, updateTeritorijaDto: UpdateTeritorijaDto) {
    return await this.teritorijaRepository.update({ teritorijosID: id }, updateTeritorijaDto);
  }

  async remove(id: number) {
    return await this.teritorijaRepository.delete({ teritorijosID: id });
  }

  async findForUser(userId: number) {
  const teritorija = await this.teritorijaRepository.findOne({ 
    where: { fk_naudotojas: userId },
    relations: ['sensoriai'] 
  });
  
  if (!teritorija) return null;
  return teritorija;
}
}
