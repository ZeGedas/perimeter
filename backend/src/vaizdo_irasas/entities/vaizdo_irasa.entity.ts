import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Naudotojas } from '../../naudotojas/entities/naudotojas.entity';
import { Dronas } from '../../dronas/entities/dronas.entity';

@Entity('vaizdo_irasas')
export class VaizdoIrasas {
  @PrimaryGeneratedColumn()
  irasolD: number;

  @Column({ type: 'datetime', nullable: true })
  pradzios_laikas: Date;

  @Column({ type: 'datetime', nullable: true })
  pabaigos_laikas: Date;

  @Column({ length: 50, nullable: true })
  trukme: string;

  @Column({ length: 255, nullable: true })
  nuoroda: string;

  @Column({ length: 255, nullable: true })
  tech_parametrai: string;

  @Column({ nullable: true })
  fk_naudotojas: number;

  @Column()
  fk_dronas: number;

  @ManyToOne(() => Naudotojas)
  @JoinColumn({ name: 'fk_naudotojas' })
  naudotojas: Naudotojas;

  @ManyToOne(() => Dronas)
  @JoinColumn({ name: 'fk_dronas' })
  dronas: Dronas;
}