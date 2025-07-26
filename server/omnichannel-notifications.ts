/**
 * Advanced Omnichannel Notification System
 * Handles multi-channel delivery with geographic awareness and DND settings
 */

import { NotificationSetting, NotificationDelivery, InsertNotificationDelivery } from "@shared/schema";

export interface NotificationChannel {
  id: string;
  name: string;
  enabled: boolean;
  priority: number; // Lower number = higher priority
  rateLimitPerMinute: number;
  supportedRegions: string[];
}

export interface DeliveryContext {
  userId: number;
  notification: {
    id: number;
    type: string;
    title: string;
    message: string;
    urgency: 'low' | 'medium' | 'high' | 'urgent';
    data?: any;
  };
  userSettings: NotificationSetting;
  userTimezone: string;
  userRegion: string;
}

export interface ChannelDeliveryResult {
  channel: string;
  status: 'sent' | 'failed' | 'blocked' | 'skipped';
  messageId?: string;
  error?: string;
  deliveredAt?: Date;
}

/**
 * Main omnichannel notification service
 */
export class OmnichannelNotificationService {
  private channels: Map<string, NotificationChannel> = new Map();
  
  constructor() {
    this.initializeChannels();
  }

  private initializeChannels() {
    // Initialize supported notification channels
    this.channels.set('email', {
      id: 'email',
      name: 'Email',
      enabled: true,
      priority: 3,
      rateLimitPerMinute: 10,
      supportedRegions: ['global']
    });

    this.channels.set('push', {
      id: 'push',
      name: 'Push Notification',
      enabled: true,
      priority: 1,
      rateLimitPerMinute: 60,
      supportedRegions: ['global']
    });

    this.channels.set('sms', {
      id: 'sms',
      name: 'SMS',
      enabled: true,
      priority: 2,
      rateLimitPerMinute: 5,
      supportedRegions: ['US', 'EU', 'CA', 'AU']
    });

    this.channels.set('telegram', {
      id: 'telegram',
      name: 'Telegram',
      enabled: true,
      priority: 4,
      rateLimitPerMinute: 30,
      supportedRegions: ['global']
    });

    this.channels.set('whatsapp', {
      id: 'whatsapp',
      name: 'WhatsApp',
      enabled: true,
      priority: 5,
      rateLimitPerMinute: 20,
      supportedRegions: ['global']
    });
  }

  /**
   * Send notification through multiple channels based on user preferences
   */
  async sendNotification(context: DeliveryContext): Promise<ChannelDeliveryResult[]> {
    const results: ChannelDeliveryResult[] = [];
    
    // Check if user is in Do Not Disturb period
    if (this.isInDNDPeriod(context.userSettings, context.userTimezone)) {
      // Only send urgent notifications during DND
      if (context.notification.urgency !== 'urgent') {
        console.log(`[OMNICHANNEL] User ${context.userId} in DND period, skipping non-urgent notification`);
        return [{
          channel: 'all',
          status: 'blocked',
          error: 'User in Do Not Disturb period'
        }];
      }
    }

    // Get enabled channels for user
    const enabledChannels = this.getEnabledChannels(context.userSettings);
    
    // Check geographic restrictions
    const allowedChannels = enabledChannels.filter(channel => 
      this.isChannelAllowedInRegion(channel, context.userRegion)
    );

    // Send through each allowed channel
    for (const channelId of allowedChannels) {
      try {
        const result = await this.sendToChannel(channelId, context);
        results.push(result);
        
        // For high urgency, send through primary channel only
        if (context.notification.urgency === 'urgent' && result.status === 'sent') {
          break;
        }
        
        // Rate limiting: delay between channel sends
        if (allowedChannels.length > 1) {
          await new Promise(resolve => setTimeout(resolve, 1000));
        }
        
      } catch (error) {
        console.error(`[OMNICHANNEL] Failed to send via ${channelId}:`, error);
        results.push({
          channel: channelId,
          status: 'failed',
          error: error instanceof Error ? error.message : 'Unknown error'
        });
      }
    }

    return results;
  }

  /**
   * Check if user is currently in Do Not Disturb period
   */
  private isInDNDPeriod(settings: NotificationSetting, timezone: string): boolean {
    if (!settings.dndEnabled) return false;

    const now = new Date();
    const userTime = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      weekday: 'long'
    }).formatToParts(now);

    const currentTime = `${userTime.find(p => p.type === 'hour')?.value}:${userTime.find(p => p.type === 'minute')?.value}`;
    const currentDay = userTime.find(p => p.type === 'weekday')?.value?.toLowerCase();

    // Check weekend DND
    if (settings.dndWeekends && (currentDay === 'saturday' || currentDay === 'sunday')) {
      return true;
    }

    // Check specific days DND
    const dndDays = settings.dndDays as string[] || [];
    if (dndDays.includes(currentDay || '')) {
      return true;
    }

    // Check time-based DND
    const startTime = settings.dndStartTime || '22:00';
    const endTime = settings.dndEndTime || '08:00';
    
    return this.isTimeInRange(currentTime, startTime, endTime);
  }

  /**
   * Check if current time is within DND time range
   */
  private isTimeInRange(currentTime: string, startTime: string, endTime: string): boolean {
    const current = this.timeToMinutes(currentTime);
    const start = this.timeToMinutes(startTime);
    const end = this.timeToMinutes(endTime);

    // Handle overnight ranges (e.g., 22:00 to 08:00)
    if (start > end) {
      return current >= start || current <= end;
    } else {
      return current >= start && current <= end;
    }
  }

  /**
   * Convert time string to minutes since midnight
   */
  private timeToMinutes(timeString: string): number {
    const [hours, minutes] = timeString.split(':').map(Number);
    return hours * 60 + minutes;
  }

  /**
   * Get list of enabled channels for user
   */
  private getEnabledChannels(settings: NotificationSetting): string[] {
    const enabled: string[] = [];
    
    if (settings.emailEnabled && settings.emailAddress) enabled.push('email');
    if (settings.pushEnabled && settings.pushToken) enabled.push('push');
    if (settings.smsEnabled && settings.smsPhoneNumber) enabled.push('sms');
    if (settings.telegramEnabled && settings.telegramChatId) enabled.push('telegram');
    if (settings.whatsappEnabled && settings.whatsappPhoneNumber) enabled.push('whatsapp');
    
    // Sort by priority (lower number = higher priority)
    return enabled.sort((a, b) => {
      const channelA = this.channels.get(a);
      const channelB = this.channels.get(b);
      return (channelA?.priority || 999) - (channelB?.priority || 999);
    });
  }

  /**
   * Check if channel is allowed in user's geographic region
   */
  private isChannelAllowedInRegion(channelId: string, userRegion: string): boolean {
    const channel = this.channels.get(channelId);
    if (!channel) return false;
    
    // Global channels are allowed everywhere
    if (channel.supportedRegions.includes('global')) return true;
    
    // Check if user's region is supported
    return channel.supportedRegions.some(region => 
      userRegion.startsWith(region) || region === userRegion
    );
  }

  /**
   * Send notification through specific channel
   */
  private async sendToChannel(channelId: string, context: DeliveryContext): Promise<ChannelDeliveryResult> {
    const { userSettings, notification } = context;
    
    switch (channelId) {
      case 'email':
        return this.sendEmail(userSettings.emailAddress!, notification);
        
      case 'push':
        return this.sendPushNotification(userSettings.pushToken!, notification);
        
      case 'sms':
        return this.sendSMS(userSettings.smsPhoneNumber!, notification);
        
      case 'telegram':
        return this.sendTelegram(userSettings.telegramChatId!, notification);
        
      case 'whatsapp':
        return this.sendWhatsApp(userSettings.whatsappPhoneNumber!, notification);
        
      default:
        throw new Error(`Unknown channel: ${channelId}`);
    }
  }

  /**
   * Send email notification
   */
  private async sendEmail(emailAddress: string, notification: any): Promise<ChannelDeliveryResult> {
    // Mock email sending - in production use SendGrid, AWS SES, etc.
    console.log(`[EMAIL] Sending to ${emailAddress}: ${notification.title}`);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return {
      channel: 'email',
      status: 'sent',
      messageId: `email_${Math.random().toString(36).substr(2, 9)}`,
      deliveredAt: new Date()
    };
  }

  /**
   * Send push notification
   */
  private async sendPushNotification(pushToken: string, notification: any): Promise<ChannelDeliveryResult> {
    // Mock push notification - in production use FCM, APNS, etc.
    console.log(`[PUSH] Sending to token ${pushToken.substr(0, 20)}...: ${notification.title}`);
    
    await new Promise(resolve => setTimeout(resolve, 200));
    
    return {
      channel: 'push',
      status: 'sent',
      messageId: `push_${Math.random().toString(36).substr(2, 9)}`,
      deliveredAt: new Date()
    };
  }

  /**
   * Send SMS notification
   */
  private async sendSMS(phoneNumber: string, notification: any): Promise<ChannelDeliveryResult> {
    // Mock SMS sending - in production use Twilio, AWS SNS, etc.
    console.log(`[SMS] Sending to ${phoneNumber}: ${notification.title}`);
    
    await new Promise(resolve => setTimeout(resolve, 800));
    
    return {
      channel: 'sms',
      status: 'sent',
      messageId: `sms_${Math.random().toString(36).substr(2, 9)}`,
      deliveredAt: new Date()
    };
  }

  /**
   * Send Telegram notification
   */
  private async sendTelegram(chatId: string, notification: any): Promise<ChannelDeliveryResult> {
    // Mock Telegram Bot API - in production use actual Telegram Bot API
    console.log(`[TELEGRAM] Sending to chat ${chatId}: ${notification.title}`);
    
    await new Promise(resolve => setTimeout(resolve, 600));
    
    return {
      channel: 'telegram',
      status: 'sent',
      messageId: `telegram_${Math.random().toString(36).substr(2, 9)}`,
      deliveredAt: new Date()
    };
  }

  /**
   * Send WhatsApp notification
   */
  private async sendWhatsApp(phoneNumber: string, notification: any): Promise<ChannelDeliveryResult> {
    // Mock WhatsApp Business API - in production use WhatsApp Business API
    console.log(`[WHATSAPP] Sending to ${phoneNumber}: ${notification.title}`);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      channel: 'whatsapp',
      status: 'sent',
      messageId: `whatsapp_${Math.random().toString(36).substr(2, 9)}`,
      deliveredAt: new Date()
    };
  }

  /**
   * Get channel statistics and health
   */
  getChannelStatus(): { channel: string; enabled: boolean; rateLimitPerMinute: number; supportedRegions: string[] }[] {
    return Array.from(this.channels.entries()).map(([id, channel]) => ({
      channel: id,
      enabled: channel.enabled,
      rateLimitPerMinute: channel.rateLimitPerMinute,
      supportedRegions: channel.supportedRegions
    }));
  }
}

// Singleton instance
export const omnichannelService = new OmnichannelNotificationService();