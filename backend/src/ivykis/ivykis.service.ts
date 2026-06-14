import { Injectable, NotFoundException, NotImplementedException } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { CreateIvykiDto } from './dto/create-ivyki.dto';
import { UpdateIvykiDto } from './dto/update-ivyki.dto';
import { NotificationService } from '../email/dto/notification.service';

@Injectable()
export class IvykisService {
  constructor(private readonly dataSource: DataSource, private readonly notificationService: NotificationService) {}

async create(createIvykiDto: CreateIvykiDto) {
    const pradziosLaikas = createIvykiDto.pradzios_laikas ?? new Date();
    console.log('EMAIL TEST');
    const result = await this.dataSource.query(
      `
      INSERT INTO ivykis (pradzios_laikas, pabaigos_laikas, koordinates, fk_sensorius, fk_dronas)
      VALUES (?, ?, ?, ?, ?)
      `,
      [
        pradziosLaikas,
        createIvykiDto.pabaigos_laikas ?? null,
        createIvykiDto.koordinates ?? null,
        createIvykiDto.fk_sensorius,
        createIvykiDto.fk_dronas ?? null,
      ],
    );

    const insertedId = result.insertId;

    const eventRows = await this.dataSource.query(
      `
      SELECT
        i.ivykioID AS id,
        COALESCE(s.tipas, 'Sensoriaus suveikimas') AS title,
        COALESCE(t.pavadinimas, 'Nežinoma teritorija') AS territory,
        i.pradzios_laikas AS startTime,
        i.koordinates AS coordinates
      FROM ivykis i
      INNER JOIN sensorius s ON s.daviklioID = i.fk_sensorius
      LEFT JOIN teritorija t ON t.teritorijosID = s.fk_teritorija
      WHERE i.ivykioID = ?
      LIMIT 1
      `,
      [insertedId],
    );

    const createdEvent = eventRows[0];

    await this.notificationService.sendPerimeterAlert(insertedId);

    return createdEvent;
  }

  async findAll() {
    const rows = await this.dataSource.query(
      `
      SELECT
        i.ivykioID AS id,
        COALESCE(s.pavadinimas, 'Sensoriaus suveikimas') AS title,
        COALESCE(t.pavadinimas, 'Nežinoma teritorija') AS territory,
        i.pradzios_laikas AS startTime,
        i.pabaigos_laikas AS endTime,
        i.koordinates AS coordinates
      FROM ivykis i
      INNER JOIN sensorius s ON s.daviklioID = i.fk_sensorius
      LEFT JOIN teritorija t ON t.teritorijosID = s.fk_teritorija
      ORDER BY
        i.pradzios_laikas IS NULL ASC,
        i.pradzios_laikas DESC,
        i.ivykioID DESC
      `,
    );

    return rows.map((row: any) => this.mapEventRow(row));
  }

  async findOne(id: number) {
    const rows = await this.dataSource.query(
      `
      SELECT
        i.ivykioID AS id,
        i.fk_sensorius AS triggeredSensorId,
        COALESCE(s.pavadinimas, 'Sensoriaus suveikimas') AS title,
        COALESCE(t.pavadinimas, 'Nežinoma teritorija') AS territory,
        i.pradzios_laikas AS startTime,
        i.pabaigos_laikas AS endTime,
        i.koordinates AS coordinates
      FROM ivykis i
      INNER JOIN sensorius s ON s.daviklioID = i.fk_sensorius
      LEFT JOIN teritorija t ON t.teritorijosID = s.fk_teritorija
      WHERE i.ivykioID = ?
      LIMIT 1
      `,
      [id],
    );

    if (!rows.length) {
      throw new NotFoundException(`Įvykis su ID ${id} nerastas`);
    }

    return this.mapEventRow(rows[0]);
  }

  update(id: number, updateIvykiDto: UpdateIvykiDto) {
    throw new NotImplementedException('Įvykio atnaujinimas dar neimplementuotas.');
  }

  remove(id: number) {
    throw new NotImplementedException('Įvykio šalinimas dar neimplementuotas.');
  }

  private mapEventRow(row: any) {
    return {
      id: Number(row.id),
      title: row.title,
      territory: row.territory,
      startTime: row.startTime,
      endTime: row.endTime,
      coordinates: row.coordinates,
      status: row.endTime ? 'Užbaigtas' : 'Aktyvus',
    };
  }
}