import { prisma } from '../prisma';
import { emailService } from './EmailService';
import { smsService } from './SMSService';
import { socketService } from './SocketService';

class NotificationService {
  /**
   * Generates and dispatches a notification through all active channels (in-app, socket, email, SMS).
   */
  async createNotification(
    userId: string,
    title: string,
    message: string,
    type: 'PROJECT_PROGRESS' | 'REVIEW_ACTION' | 'MILESTONE_COMPLETION' | 'CHAT_MESSAGE' | 'THREAD_ACTIVITY'
  ) {
    try {
      // 1. Fetch user to get their contact details
      const user = await prisma.user.findUnique({
        where: { id: userId },
      });

      if (!user) {
        console.error(`[NotificationService] User ${userId} not found. Cannot send notification.`);
        return null;
      }

      // 2. Persist in database for in-app notification history
      const notification = await prisma.sentNotification.create({
        data: {
          userId,
          title,
          message,
          type,
        },
      });

      // 3. Emit real-time WebSocket notification if user is online
      const online = socketService.sendToUser(userId, 'notification', notification);
      if (online) {
        console.log(`[NotificationService] Sent real-time in-app notification to online user: ${user.name}`);
      }

      // 4. Send Email Alert
      if (user.email) {
        const emailHtml = `
          <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 5px;">
            <h2 style="color: #2b6cb0;">${title}</h2>
            <p style="font-size: 16px; color: #4a5568; line-height: 1.5;">${message}</p>
            <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
            <small style="color: #a0aec0;">This is an automated notification from the SIH Notification and Communication System.</small>
          </div>
        `;
        // Send email asynchronously so it doesn't block the API thread
        emailService.sendEmail(user.email, title, message, emailHtml).catch((err) => {
          console.error(`[NotificationService] Email error for ${user.email}:`, err);
        });
      }

      // 5. Send SMS Alert
      if (user.phoneNumber) {
        const smsMessage = `[SIH] ${title}: ${message}`;
        // Send SMS asynchronously
        smsService.sendSMS(user.phoneNumber, smsMessage).catch((err) => {
          console.error(`[NotificationService] SMS error for ${user.phoneNumber}:`, err);
        });
      }

      return notification;
    } catch (err) {
      console.error('[NotificationService] Failed to create or dispatch notification:', err);
      return null;
    }
  }

  /**
   * Helper to notify multiple users at once
   */
  async notifyUsers(
    userIds: string[],
    title: string,
    message: string,
    type: 'PROJECT_PROGRESS' | 'REVIEW_ACTION' | 'MILESTONE_COMPLETION' | 'CHAT_MESSAGE' | 'THREAD_ACTIVITY'
  ) {
    // Filter out duplicates and nulls
    const uniqueUserIds = [...new Set(userIds.filter((id): id is string => !!id))];
    const promises = uniqueUserIds.map((id) => this.createNotification(id, title, message, type));
    return Promise.all(promises);
  }
}

export const notificationService = new NotificationService();
