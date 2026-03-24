import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('teritorija')
export class Teritorija {
  @PrimaryGeneratedColumn()
  teritorijosID: number;

  @Column({ length: 255, nullable: true })
  pavadinimas: string;

  @Column({ type: 'double', nullable: true })
  plotas: number;

  @Column({ type: 'double', nullable: true })
  perimetro_ilgis: number;

  @Column({ length: 255, nullable: true })
  koordinates: string;
}