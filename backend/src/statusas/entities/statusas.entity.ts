import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('statusas')
export class Statusas {
  @PrimaryGeneratedColumn()
  id_statusas: number;

  @Column({ length: 20 })
  name: string;
}