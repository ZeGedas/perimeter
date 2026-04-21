import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToOne } from 'typeorm';
import { Sensorius } from '../../sensorius/entities/sensorius.entity';
import { Naudotojas } from 'src/naudotojas/entities/naudotojas.entity';

@Entity('teritorija')
export class Teritorija {
  @PrimaryGeneratedColumn()
  teritorijosID!: number;

  @Column({ length: 255, nullable: true })
  pavadinimas!: string;

  @Column({ type: 'double', nullable: true })
  plotas!: number;

  @Column({ type: 'double', nullable: true })
  perimetro_ilgis!: number;

  @Column({ length: 255, nullable: true })
  koordinates!: string;

  @Column({ length: 255, nullable: true })
  house_top!: string;

  @Column({ length: 255, nullable: true })
  house_left!: string;

  @OneToMany(() => Sensorius, (sensorius) => sensorius.teritorija, { cascade: true })
  sensoriai!: Sensorius[];

  @Column()
  fk_naudotojas!: number;

  @ManyToOne(() => Naudotojas, (n) => n.teritorijos, { onDelete: 'CASCADE' })
  naudotojas!: Naudotojas;
  
}