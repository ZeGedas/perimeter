import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EmailRecipient } from './email-recipient.entity';
import { CreateEmailRecipientDto } from '../email/dto/create-email-recipient.dto';

@Injectable()
export class EmailRecipientsService {
  constructor(
    @InjectRepository(EmailRecipient)
    private readonly recipientRepository: Repository<EmailRecipient>,
  ) {}

  async findAll() {
    return this.recipientRepository.find({
      order: { name: 'ASC' },
    });
  }

  async findActive() {
    return this.recipientRepository.find({
      where: { isActive: true },
      order: { name: 'ASC' },
    });
  }

  async findAllForUser(userId: number) {
    return this.recipientRepository.find({
      where: { fk_naudotojas: userId },
      order: { name: 'ASC' },
    });
  }

  async create(dto: CreateEmailRecipientDto, userId: number) {
    const existing = await this.recipientRepository.findOne({
      where: {
        email: dto.email.trim().toLowerCase(),
        fk_naudotojas: userId,
      },
    });

    if (existing) {
      throw new ConflictException('Toks el. pašto adresas jau egzistuoja');
    }

    const recipient = this.recipientRepository.create({
      name: dto.name.trim(),
      email: dto.email.trim().toLowerCase(),
      role: dto.role,
      isActive: true,
      fk_naudotojas: userId,
    });

    return this.recipientRepository.save(recipient);
  }

  async remove(id: number, userId: number) {
    const recipient = await this.recipientRepository.findOne({
      where: {
        id,
        fk_naudotojas: userId,
      },
    });

    if (!recipient) {
      throw new NotFoundException('Gavėjas nerastas');
    }

    await this.recipientRepository.remove(recipient);
    return { message: 'Gavėjas pašalintas' };
  }
}