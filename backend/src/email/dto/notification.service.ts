import { Injectable, BadRequestException } from '@nestjs/common';
import { MailService } from '../mail.service';
import { EmailRecipientsService } from '../email-recipients.service';

@Injectable()
export class NotificationService {
  constructor(
    private readonly mailService: MailService,
    private readonly recipientsService: EmailRecipientsService,
  ) {}

  async sendTestEmail(optionalEmail?: string) {
    if (optionalEmail) {
      await this.mailService.sendTestEmail(optionalEmail);
      return { message: 'Bandomasis laiškas išsiųstas' };
    }

    const recipients = await this.recipientsService.findActive();

    if (!recipients.length) {
      throw new BadRequestException('Nėra aktyvių gavėjų');
    }

    await this.mailService.sendTestEmail(recipients.map((r) => r.email));
    return { message: 'Bandomasis laiškas išsiųstas aktyviems gavėjams' };
  }

  async sendPerimeterAlert(event: {
    title: string;
    location?: string;
    timestamp?: string;
    description?: string;
  }) {
    const recipients = await this.recipientsService.findActive();

    if (!recipients.length) {
      throw new BadRequestException('Nėra aktyvių gavėjų');
    }

    await this.mailService.sendPerimeterAlert(
      recipients.map((r) => r.email),
      event,
    );

    return { message: 'Perimetro perspėjimas išsiųstas' };
  }
}