import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sensorius } from '../../sensorius/entities/sensorius.entity';
import { Dronas } from '../../dronas/entities/dronas.entity';

@Entity('ivykis')
export class Ivykis {
  @PrimaryGeneratedColumn()
  ivykioID: number;

  @Column({ type: 'datetime', nullable: true })
  pradzios_laikas: Date;

  @Column({ type: 'datetime', nullable: true })
  pabaigos_laikas: Date;

  @Column({ length: 255, nullable: true })
  koordinates: string;

  @Column()
  fk_sensorius: number;

  @Column({ nullable: true })
  fk_dronas: number;

  @ManyToOne(() => Sensorius, { onDelete: 'CASCADE' }) // Pridėk čia
  @JoinColumn({ name: 'fk_sensorius' })
  sensorius: Sensorius;

  @ManyToOne(() => Dronas)
  @JoinColumn({ name: 'fk_dronas' })
  dronas: Dronas;
}
