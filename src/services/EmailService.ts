import nodemailer from 'nodemailer';
import { config } from '../config';

class EmailService {
  private transporter: nodemailer.Transporter | null = null;

  constructor() {
    this.initializeTransporter();
  }

  private initializeTransporter() {
    if (config.EMAIL.MOCK) {
      console.log('[EmailService] Mock mode is enabled. Emails will be logged to console.');
      return;
    }

    if (!config.EMAIL.USER || !config.EMAIL.PASS) {
      console.log('[EmailService] Email credentials missing. Falling back to Mock mode.');
      return;
    }

    try {
      this.transporter = nodemailer.createTransport({
        host: config.EMAIL.HOST,
        port: config.EMAIL.PORT,
        secure: config.EMAIL.SECURE,
        auth: {
          user: config.EMAIL.USER,
          pass: config.EMAIL.PASS,
        },
      });
      console.log('[EmailService] SMTP Transporter configured successfully.');
    } catch (err) {
      console.error('[EmailService] Failed to configure SMTP transporter:', err);
    }
  }

  /**
   * Sends an email
   */
  async sendEmail(to: string, subject: string, text: string, html?: string): Promise<boolean> {
    const from = config.EMAIL.FROM;

    if (config.EMAIL.MOCK || !this.transporter) {
      console.log('\n--- MOCK EMAIL SENT ---');
      console.log(`To:      ${to}`);
      console.log(`From:    ${from}`);
      console.log(`Subject: ${subject}`);
      console.log(`Content:\n${text}`);
      if (html) {
        console.log(`HTML Content:\n${html}`);
      }
      console.log('-----------------------\n');
      return true;
    }

    try {
      const info = await this.transporter.sendMail({
        from,
        to,
        subject,
        text,
        html,
      });
      console.log(`[EmailService] Email sent successfully. MessageId: ${info.messageId}`);
      return true;
    } catch (err) {
      console.error(`[EmailService] Error sending email to ${to}:`, err);
      return false;
    }
  }
}

export const emailService = new EmailService();
