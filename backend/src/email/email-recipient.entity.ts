import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('email_recipient')
export class EmailRecipient {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 120 })
  name: string;

  @Column({ length: 255 })
  email: string;

  @Column({ length: 50, default: 'Stebėtojas' })
  role: string;

  @Column({ default: true })
  isActive: boolean;

  @Column()
  fk_naudotojas: number;
}