import { config } from '../config';

class SMSService {
  /**
   * Sends an SMS message.
   */
  async sendSMS(to: string, message: string): Promise<boolean> {
    if (config.SMS.MOCK || !config.SMS.TWILIO_ACCOUNT_SID || !config.SMS.TWILIO_AUTH_TOKEN) {
      console.log('\n--- MOCK SMS SENT ---');
      console.log(`To:      ${to}`);
      console.log(`Message: ${message}`);
      console.log('----------------------\n');
      return true;
    }

    // Twilio lazy load if needed to keep dependencies light
    try {
      // Dynamic import to avoid crash if twilio is not in package.json
      // We didn't add twilio to package.json since user didn't request a specific paid provider,
      // so mock mode is default. We show the code pattern here.
      const twilio = require('twilio');
      const client = twilio(config.SMS.TWILIO_ACCOUNT_SID, config.SMS.TWILIO_AUTH_TOKEN);
      
      const payload = await client.messages.create({
        body: message,
        from: config.SMS.TWILIO_PHONE_NUMBER,
        to: to,
      });

      console.log(`[SMSService] SMS sent successfully. SID: ${payload.sid}`);
      return true;
    } catch (err) {
      console.error(`[SMSService] Error sending SMS to ${to}:`, err);
      return false;
    }
  }
}

export const smsService = new SMSService();
