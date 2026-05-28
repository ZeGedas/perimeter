import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Statusas } from '../../statusas/entities/statusas.entity';
import { Teritorija } from '../../teritorija/entities/teritorija.entity';

@Entity('sensorius')
export class Sensorius {
  @PrimaryGeneratedColumn()
  daviklioID!: number;

  @Column({ length: 255, nullable: true })
  tuyaDeviceId!: string;

  @Column({ length: 50, nullable: true })
  pavadinimas!: string;

  @Column({ length: 50, nullable: true })
  top!: string;

  @Column({ length: 50, nullable: true })
  left!: string;

  @Column({ length: 50, nullable: true })
  side!: string;

  @Column({ length: 50, nullable: true })
  tipas!: string;

  @Column({ length: 255, nullable: true })
  koordinates!: string;

  @Column({ length: 255, nullable: true })
  baterija!: string;

  @Column()
  fk_statusas!: number;

  @Column()
  fk_teritorija!: number;

  @ManyToOne(() => Statusas)
  @JoinColumn({ name: 'fk_statusas' })
  statusas!: Statusas;

  @ManyToOne(() => Teritorija, (t) => t.sensoriai, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'fk_teritorija' })
  teritorija!: Teritorija;
}
