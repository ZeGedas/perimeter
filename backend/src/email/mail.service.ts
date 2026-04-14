import { Injectable, InternalServerErrorException } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: Number(process.env.MAIL_PORT),
    secure: Number(process.env.MAIL_PORT) === 465,
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },
  });

  async sendMail(to: string | string[], subject: string, html: string, text?: string) {
    try {
      return await this.transporter.sendMail({
        from: process.env.MAIL_FROM,
        to,
        subject,
        html,
        text,
      });
    } catch (error) {
        console.error('MAIL SEND ERROR:', error);
      throw new InternalServerErrorException('Nepavyko išsiųsti el. laiško');
    }
  }

  async sendPerimeterAlert(to: string | string[], details: {
    title: string;
    location?: string;
    timestamp?: string;
    description?: string;
  }) {
    const subject = `Perimetro perspėjimas: ${details.title}`;

    const html = `
      <h2>Perimetro perspėjimas</h2>
      <p><strong>Įvykis:</strong> ${details.title}</p>
      <p><strong>Vieta:</strong> ${details.location ?? '-'}</p>
      <p><strong>Laikas:</strong> ${details.timestamp ?? new Date().toLocaleString()}</p>
      <p><strong>Aprašymas:</strong> ${details.description ?? '-'}</p>
    `;

    const text = `
Perimetro perspėjimas

Įvykis: ${details.title}
Vieta: ${details.location ?? '-'}
Laikas: ${details.timestamp ?? new Date().toLocaleString()}
Aprašymas: ${details.description ?? '-'}
    `;

    return this.sendMail(to, subject, html, text);
  }

  async sendTestEmail(to: string | string[]) {
    return this.sendMail(
      to,
      'Bandomasis Perimeter sistemos laiškas',
      `<p>Šis laiškas patvirtina, kad el. pašto siuntimas veikia.</p>`,
      'Šis laiškas patvirtina, kad el. pašto siuntimas veikia.',
    );
  }
}