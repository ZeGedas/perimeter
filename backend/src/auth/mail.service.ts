import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: Number(process.env.MAIL_PORT),
    secure: false,
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },
  });

  async sendPasswordResetEmail(to: string, resetUrl: string) {
    await this.transporter.sendMail({
      from: process.env.MAIL_FROM,
      to,
      subject: 'Slaptažodžio atkūrimas',
      html: `
        <p>Gavome slaptažodžio atkūrimo užklausą.</p>
        <p>Paspauskite nuorodą žemiau:</p>
        <p><a href="${resetUrl}">${resetUrl}</a></p>
        <p>Nuoroda galioja 15 minučių.</p>
      `,
    });
  }
}