import dotenv from 'dotenv';
import path from 'path';

// Load environment variables
dotenv.config();

export const config = {
  PORT: process.env.PORT || 3000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  
  // Email configurations
  EMAIL: {
    HOST: process.env.EMAIL_HOST || 'smtp.ethereal.email',
    PORT: parseInt(process.env.EMAIL_PORT || '587', 10),
    SECURE: process.env.EMAIL_SECURE === 'true',
    USER: process.env.EMAIL_USER || '',
    PASS: process.env.EMAIL_PASS || '',
    FROM: process.env.EMAIL_FROM || '"SIH Notification System" <noreply@sih-pnc.gov.in>',
    MOCK: process.env.EMAIL_MOCK !== 'false', // Default to mock in dev
  },

  // SMS configurations
  SMS: {
    MOCK: process.env.SMS_MOCK !== 'false', // Default to mock/log
    TWILIO_ACCOUNT_SID: process.env.TWILIO_ACCOUNT_SID || '',
    TWILIO_AUTH_TOKEN: process.env.TWILIO_AUTH_TOKEN || '',
    TWILIO_PHONE_NUMBER: process.env.TWILIO_PHONE_NUMBER || '',
  },
};
