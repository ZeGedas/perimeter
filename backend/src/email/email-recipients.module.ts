import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmailRecipient } from './email-recipient.entity';
import { EmailRecipientsService } from './email-recipients.service';
import { EmailRecipientsController } from './email-recipients.controller';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([EmailRecipient]), AuthModule],
  providers: [EmailRecipientsService],
  controllers: [EmailRecipientsController],
  exports: [EmailRecipientsService],
})
export class EmailRecipientsModule {}