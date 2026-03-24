import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { DronoBusena } from '../../drono_busena/entities/drono_busena.entity';
import { Naudotojas } from '../../naudotojas/entities/naudotojas.entity';

@Entity('dronas')
export class Dronas {
  @PrimaryGeneratedColumn()
  dronoID: number;

  @Column({ length: 100, nullable: true })
  modelis: string;

  @Column({ type: 'int', nullable: true })
  baterijos_lygis: number;

  @Column({ length: 255, nullable: true })
  koordinates: string;

  @Column()
  fk_dronoBusena: number;

  @Column({ nullable: true })
  fk_naudotojas: number;

  @ManyToOne(() => DronoBusena)
  @JoinColumn({ name: 'fk_dronoBusena' })
  busena: DronoBusena;

  @ManyToOne(() => Naudotojas)
  @JoinColumn({ name: 'fk_naudotojas' })
  naudotojas: Naudotojas;
}