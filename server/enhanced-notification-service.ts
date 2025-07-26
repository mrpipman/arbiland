import { MailService } from '@sendgrid/mail';
import twilio from 'twilio';
import { telegramBot } from './telegram-bot';
import { whatsAppService } from './whatsapp-service';
import { oneSignalService } from './onesignal-service';
import cron from 'node-cron';

export class EnhancedNotificationService {
  private sendGrid: MailService | null = null;
  private twilio: any | null = null;
  private isInitialized = false;

  constructor() {
    this.initializeServices();
    this.setupDigestSchedules();
  }

  private initializeServices() {
    // Initialize SendGrid
    const sendGridKey = process.env.SENDGRID_API_KEY;
    if (sendGridKey) {
      this.sendGrid = new MailService();
      this.sendGrid.setApiKey(sendGridKey);
      console.log('[ENHANCED-NOTIFICATIONS] SendGrid initialized');
    }

    // Initialize Twilio SMS
    const twilioSid = process.env.TWILIO_ACCOUNT_SID;
    const twilioToken = process.env.TWILIO_AUTH_TOKEN;
    if (twilioSid && twilioToken) {
      this.twilio = twilio(twilioSid, twilioToken);
      console.log('[ENHANCED-NOTIFICATIONS] Twilio SMS initialized');
    }

    this.isInitialized = true;
    console.log('[ENHANCED-NOTIFICATIONS] Service fully initialized');
  }

  async sendOmnichannelNotification(userId: number, notification: any, settings: any): Promise<void> {
    const promises: Promise<any>[] = [];
    const results = {
      email: false,
      sms: false,
      push: false,
      telegram: false,
      whatsapp: false
    };

    // Check quiet hours
    if (this.isQuietHours(settings) && !this.isEmergency(notification)) {
      console.log(`[NOTIFICATIONS] Skipping notification for user ${userId} - quiet hours active`);
      return;
    }

    // Check geo-filtering
    if (!this.isRegionMatch(notification, settings)) {
      console.log(`[NOTIFICATIONS] Skipping notification for user ${userId} - region mismatch`);
      return;
    }

    try {
      // Email notification
      if (settings.emailEnabled && settings.emailAddress) {
        promises.push(
          this.sendEmailNotification(settings.emailAddress, notification)
            .then(success => { results.email = success; })
            .catch(err => console.error('[EMAIL] Error:', err))
        );
      }

      // SMS notification
      if (settings.smsEnabled && settings.smsPhoneNumber) {
        promises.push(
          this.sendSMSNotification(settings.smsPhoneNumber, notification)
            .then(success => { results.sms = success; })
            .catch(err => console.error('[SMS] Error:', err))
        );
      }

      // Push notification
      if (settings.enableMobilePush && settings.oneSignalPlayerId) {
        promises.push(
          oneSignalService.sendPushNotification([settings.oneSignalPlayerId], notification)
            .then(success => { results.push = success; })
            .catch(err => console.error('[PUSH] Error:', err))
        );
      }

      // Telegram notification
      if (settings.telegramEnabled && settings.telegramChatId) {
        promises.push(
          telegramBot.sendSureBetNotification(settings.telegramChatId, notification)
            .then(success => { results.telegram = success; })
            .catch(err => console.error('[TELEGRAM] Error:', err))
        );
      }

      // WhatsApp notification
      if (settings.whatsappEnabled && settings.whatsappPhoneNumber) {
        promises.push(
          whatsAppService.sendSureBetNotification(settings.whatsappPhoneNumber, notification)
            .then(success => { results.whatsapp = success; })
            .catch(err => console.error('[WHATSAPP] Error:', err))
        );
      }

      await Promise.allSettled(promises);
      
      // Track notification analytics
      await this.trackNotificationStats(userId, notification.id, results);
      
      console.log(`[NOTIFICATIONS] Sent to user ${userId}:`, results);
    } catch (error) {
      console.error('[NOTIFICATIONS] Omnichannel send error:', error);
    }
  }

  private async sendEmailNotification(email: string, notification: any): Promise<boolean> {
    if (!this.sendGrid) return false;

    try {
      const emailContent = this.generateEmailHTML(notification);
      
      const msg = {
        to: email,
        from: {
          email: process.env.SENDGRID_FROM_EMAIL || 'noreply@betflow.app',
          name: 'BetFlow Alerts'
        },
        subject: `🚀 New SureBet: ${notification.sport} - ${notification.profitMargin}% Profit`,
        html: emailContent,
        text: this.generateEmailText(notification),
        trackingSettings: {
          clickTracking: { enable: true },
          openTracking: { enable: true },
          subscriptionTracking: { enable: false }
        }
      };

      await this.sendGrid.send(msg);
      return true;
    } catch (error) {
      console.error('[EMAIL] Send error:', error);
      return false;
    }
  }

  private async sendSMSNotification(phoneNumber: string, notification: any): Promise<boolean> {
    if (!this.twilio) return false;

    try {
      const message = `🚀 BetFlow Alert: ${notification.sport} - ${notification.eventName}. ${notification.profitMargin}% profit opportunity! Open app: https://betflow.replit.app/surebet/${notification.id}`;

      await this.twilio.messages.create({
        body: message,
        from: process.env.TWILIO_PHONE_NUMBER,
        to: phoneNumber
      });

      return true;
    } catch (error) {
      console.error('[SMS] Send error:', error);
      return false;
    }
  }

  private generateEmailHTML(notification: any): string {
    return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BetFlow SureBet Alert</title>
  <style>
    .container { max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif; }
    .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; text-align: center; }
    .content { padding: 30px 20px; background: #ffffff; }
    .alert-box { background: #f8f9fa; border-left: 4px solid #28a745; padding: 20px; margin: 20px 0; }
    .profit-highlight { font-size: 24px; font-weight: bold; color: #28a745; }
    .button { display: inline-block; background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; margin: 10px 5px; }
    .footer { background: #f8f9fa; padding: 20px; text-align: center; font-size: 12px; color: #6c757d; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🚀 New SureBet Alert!</h1>
    </div>
    <div class="content">
      <div class="alert-box">
        <h2>${notification.sport}: ${notification.eventName}</h2>
        <p class="profit-highlight">${notification.profitMargin}% Profit Opportunity</p>
        <p><strong>Expires:</strong> ${new Date(notification.expiresAt).toLocaleString()}</p>
        
        <h3>📊 Betting Legs:</h3>
        ${notification.legs?.map((leg: any, index: number) => `
          <p>${index + 1}. <strong>${leg.bookmaker}</strong> - ${leg.selection} @ ${leg.odds}</p>
        `).join('') || '<p>Multiple bookmakers involved</p>'}
        
        <p><strong>💡 Potential Profit:</strong> $${(notification.totalStake * (notification.profitMargin / 100)).toFixed(2)}</p>
      </div>
      
      <div style="text-align: center;">
        <a href="https://betflow.replit.app/surebet/${notification.id}" class="button">📱 Open in App</a>
        <a href="https://betflow.replit.app/surebet/${notification.id}#calculator" class="button">🧮 Calculate Stakes</a>
      </div>
    </div>
    <div class="footer">
      <p>BetFlow - Your Sports Arbitrage Platform</p>
      <p><a href="https://betflow.replit.app/settings">Manage Notifications</a> | <a href="#">Unsubscribe</a></p>
    </div>
  </div>
</body>
</html>
    `;
  }

  private generateEmailText(notification: any): string {
    return `
🚀 BetFlow SureBet Alert

${notification.sport}: ${notification.eventName}
Profit: ${notification.profitMargin}%
Expires: ${new Date(notification.expiresAt).toLocaleString()}

Bookmakers:
${notification.legs?.map((leg: any, index: number) => 
  `${index + 1}. ${leg.bookmaker} - ${leg.selection} @ ${leg.odds}`
).join('\n') || 'Multiple bookmakers involved'}

Potential Profit: $${(notification.totalStake * (notification.profitMargin / 100)).toFixed(2)}

Open in app: https://betflow.replit.app/surebet/${notification.id}

Manage notifications: https://betflow.replit.app/settings
    `;
  }

  private setupDigestSchedules() {
    // Hourly digest at minute 0
    cron.schedule('0 * * * *', () => {
      this.processHourlyDigests();
    });

    // Daily digest at 9 AM
    cron.schedule('0 9 * * *', () => {
      this.processDailyDigests();
    });

    console.log('[DIGESTS] Cron schedules initialized');
  }

  private async processHourlyDigests() {
    console.log('[DIGESTS] Processing hourly digests...');
    // Implementation would query users with digestOption = 'hourly'
    // and send digest notifications
  }

  private async processDailyDigests() {
    console.log('[DIGESTS] Processing daily digests...');
    // Implementation would query users with digestOption = 'daily'
    // and send digest notifications
  }

  private isQuietHours(settings: any): boolean {
    const now = new Date();
    const currentHour = now.getHours();
    const quietStart = settings.quietStart || 22;
    const quietEnd = settings.quietEnd || 8;

    if (quietStart < quietEnd) {
      return currentHour >= quietStart || currentHour < quietEnd;
    } else {
      return currentHour >= quietStart && currentHour < quietEnd;
    }
  }

  private isEmergency(notification: any): boolean {
    // Emergency criteria: high profit margin or expiring soon
    return (
      notification.profitMargin > 10 || 
      notification.priority === 'urgent' ||
      (new Date(notification.expiresAt).getTime() - Date.now()) < 300000 // 5 minutes
    );
  }

  private isRegionMatch(notification: any, settings: any): boolean {
    if (settings.geoRegion === 'global') return true;
    
    // Check if notification sport/league matches user's region
    const notificationRegion = this.mapSportToRegion(notification.sport, notification.league);
    return notificationRegion === settings.geoRegion || notificationRegion === 'global';
  }

  private mapSportToRegion(sport: string, league: string): string {
    const regionMappings: Record<string, string> = {
      'NFL': 'us',
      'NBA': 'us',
      'MLB': 'us',
      'Premier League': 'eu',
      'Champions League': 'eu',
      'Bundesliga': 'eu',
      'J-League': 'asia',
      'NPB': 'asia'
    };

    return regionMappings[league] || 'global';
  }

  private async trackNotificationStats(userId: number, notificationId: number, results: any) {
    try {
      // This would insert into notificationStats table
      const stats = {
        userId,
        notificationId,
        sent: Object.values(results).some(Boolean),
        channel: Object.keys(results).filter(key => results[key as keyof typeof results]).join(','),
        sentAt: new Date()
      };
      
      console.log('[ANALYTICS] Tracking notification stats:', stats);
      // In real implementation, this would insert into database
    } catch (error) {
      console.error('[ANALYTICS] Stats tracking error:', error);
    }
  }

  // Test endpoints
  async sendTestEmail(email: string): Promise<boolean> {
    if (!this.sendGrid) return false;

    try {
      const msg = {
        to: email,
        from: {
          email: process.env.SENDGRID_FROM_EMAIL || 'noreply@betflow.app',
          name: 'BetFlow Alerts'
        },
        subject: '🧪 BetFlow Email Test',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2>🧪 Email Test Successful!</h2>
            <p>Your BetFlow email notifications are working correctly.</p>
            <p>You'll receive real-time SureBet alerts and digest notifications.</p>
            <a href="https://betflow.replit.app/settings" style="background: #667eea; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Manage Settings</a>
          </div>
        `,
        text: '🧪 BetFlow email test successful! Your notifications are working correctly.'
      };

      await this.sendGrid.send(msg);
      return true;
    } catch (error) {
      console.error('[EMAIL] Test send error:', error);
      return false;
    }
  }

  async sendTestSMS(phoneNumber: string): Promise<boolean> {
    if (!this.twilio) return false;

    try {
      await this.twilio.messages.create({
        body: '🧪 BetFlow SMS test successful! You\'ll receive real-time SureBet alerts. Reply STOP to unsubscribe.',
        from: process.env.TWILIO_PHONE_NUMBER,
        to: phoneNumber
      });

      return true;
    } catch (error) {
      console.error('[SMS] Test send error:', error);
      return false;
    }
  }
}

// Export singleton instance
export const enhancedNotificationService = new EnhancedNotificationService();