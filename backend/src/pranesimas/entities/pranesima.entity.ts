import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Ivykis } from '../../ivykis/entities/ivykis.entity';
import { Naudotojas } from '../../naudotojas/entities/naudotojas.entity';

@Entity('pranesimas')
export class Pranesimas {
  @PrimaryGeneratedColumn()
  pranesimoID: number;

  @Column({ type: 'datetime', nullable: true })
  issiuntimo_laikas: Date;

  @Column({ type: 'text', nullable: true })
  aprasymas: string;

  @Column({ type: 'tinyint', nullable: true })
  siuntimas: number;

  @Column()
  fk_ivykis: number;

  @Column()
  fk_naudotojas: number;

  @ManyToOne(() => Ivykis)
  @JoinColumn({ name: 'fk_ivykis' })
  ivykis: Ivykis;

  @ManyToOne(() => Naudotojas)
  @JoinColumn({ name: 'fk_naudotojas' })
  naudotojas: Naudotojas;
}