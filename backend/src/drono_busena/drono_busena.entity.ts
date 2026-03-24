import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('drono_busena')
export class DronoBusena {
  @PrimaryGeneratedColumn()
  id_dronoBusena: number;

  @Column({ length: 20 })
  name: string;
}