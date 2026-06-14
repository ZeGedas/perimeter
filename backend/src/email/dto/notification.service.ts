import { Injectable, BadRequestException } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { MailService } from '../mail.service';
import { EmailRecipientsService } from '../email-recipients.service';

@Injectable()
export class NotificationService {
  constructor(
    private readonly mailService: MailService,
    private readonly recipientsService: EmailRecipientsService,
    private readonly dataSource: DataSource,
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

async sendPerimeterAlert(eventId: number) {
  const eventRows = await this.dataSource.query(
    `
    SELECT
      i.ivykioID AS id,
      COALESCE(s.tipas, 'Sensoriaus suveikimas') AS title,
      COALESCE(t.pavadinimas, 'Nežinoma teritorija') AS territory,
      i.pradzios_laikas AS startTime,
      i.koordinates AS coordinates
    FROM ivykis i
    INNER JOIN sensorius s ON s.daviklioID = i.fk_sensorius
    LEFT JOIN teritorija t ON t.teritorijosID = s.fk_teritorija
    WHERE i.ivykioID = ?
    LIMIT 1
    `,
    [eventId],
  );

  const event = eventRows[0];

  if (!event) {
    throw new BadRequestException('Įvykis nerastas');
  }

  const ownerRows = await this.dataSource.query(
    `
    SELECT DISTINCT n.el_pastas AS email
    FROM ivykis i
    INNER JOIN sensorius s ON s.daviklioID = i.fk_sensorius
    INNER JOIN naudotojas n ON n.fk_teritorija = s.fk_teritorija
    WHERE i.ivykioID = ?
      AND n.el_pastas IS NOT NULL
    `,
    [eventId],
  );

  const recipientRows = await this.dataSource.query(
    `
    SELECT DISTINCT er.email
    FROM ivykis i
    INNER JOIN sensorius s ON s.daviklioID = i.fk_sensorius
    INNER JOIN naudotojas n ON n.fk_teritorija = s.fk_teritorija
    INNER JOIN email_recipient er ON er.fk_naudotojas = n.vartotojoID
    WHERE i.ivykioID = ?
      AND er.isActive = 1
    `,
    [eventId],
  );

  const emails = [
    ...ownerRows.map((row: any) => row.email),
    ...recipientRows.map((row: any) => row.email),
  ].filter(Boolean);

  const uniqueEmails = [...new Set(emails)];

  if (!uniqueEmails.length) {
    throw new BadRequestException('Šiai teritorijai nėra gavėjų');
  }

  await this.mailService.sendPerimeterAlert(uniqueEmails, {
    title: event.title,
    location: event.territory,
    timestamp: event.startTime
      ? new Date(event.startTime).toLocaleString('lt-LT')
      : new Date().toLocaleString('lt-LT'),
    description: event.coordinates
      ? `Koordinatės: ${event.coordinates}`
      : 'Užfiksuotas naujas įvykis sistemoje.',
    eventId: event.id,
  });

  return { message: 'Perspėjimas išsiųstas' };
}
}