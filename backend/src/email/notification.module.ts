import { Module } from '@nestjs/common';
import { NotificationController } from './notification.controller';
import { NotificationService } from './dto/notification.service';
import { MailService } from './mail.service';
import { EmailRecipientsModule } from '../email/email-recipients.module';

@Module({
  imports: [EmailRecipientsModule],
  controllers: [NotificationController],
  providers: [NotificationService, MailService],
  exports: [NotificationService],
})
export class NotificationModule {}