import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
//import { Role } from '../../role/entities/role.entity';
import { Teritorija } from '../../teritorija/entities/teritorija.entity';

@Entity('naudotojas')
export class Naudotojas {
  @PrimaryGeneratedColumn()
  vartotojoID!: number;

  @Column({ length: 100, nullable: true })
  vardas!: string;

  @Column({ length: 100, nullable: true })
  pavarde!: string;

  @Column({ length: 255, nullable: true })
  el_pastas!: string;

  @Column({ length: 255, nullable: true })
  slaptazodis!: string;

  @Column({ length: 50, nullable: true })
  tel_numeris!: string;

  @Column()
  fk_role!: number;

  @Column({ nullable: true })
  fk_teritorija!: number;

  /*@ManyToOne(() => Role)
  @JoinColumn({ name: 'fk_role' })
  role: Role;

  @ManyToOne(() => Teritorija)
  @JoinColumn({ name: 'fk_teritorija' })
  teritorija: Teritorija;*/

  @Column({ nullable: true, length: 255 })
  resetPasswordToken!: string;

  @Column({ type: 'datetime', nullable: true })
  resetPasswordExpires!: Date | null;

  @OneToMany(() => Teritorija, (t) => t.naudotojas)
  teritorijos!: Teritorija[];
}