import webpush from 'web-push';
import { storage } from '../storage';

interface PushSubscription {
  endpoint: string;
  keys: {
    p256dh: string;
    auth: string;
  };
}

interface NotificationPayload {
  title: string;
  body: string;
  icon?: string;
  badge?: string;
  tag?: string;
  data?: any;
  actions?: Array<{
    action: string;
    title: string;
    icon?: string;
  }>;
}

export class PushNotificationService {
  private vapidKeys: {
    publicKey: string;
    privateKey: string;
  };

  constructor() {
    // Generate VAPID keys for push notifications
    this.vapidKeys = {
      publicKey: process.env.VAPID_PUBLIC_KEY || this.generateVapidKeys().publicKey,
      privateKey: process.env.VAPID_PRIVATE_KEY || this.generateVapidKeys().privateKey
    };

    // Configure web-push
    webpush.setVapidDetails(
      'mailto:support@arbiboard.com',
      this.vapidKeys.publicKey,
      this.vapidKeys.privateKey
    );
  }

  private generateVapidKeys() {
    return webpush.generateVAPIDKeys();
  }

  public getVapidPublicKey(): string {
    return this.vapidKeys.publicKey;
  }

  /**
   * Subscribe user to push notifications
   */
  async subscribeUser(userId: string, subscription: PushSubscription): Promise<void> {
    try {
      await storage.savePushSubscription(userId, subscription);
      console.log(`User ${userId} subscribed to push notifications`);
    } catch (error) {
      console.error('Error subscribing user to push notifications:', error);
      throw error;
    }
  }

  /**
   * Unsubscribe user from push notifications
   */
  async unsubscribeUser(userId: string, endpoint: string): Promise<void> {
    try {
      await storage.removePushSubscription(userId, endpoint);
      console.log(`User ${userId} unsubscribed from push notifications`);
    } catch (error) {
      console.error('Error unsubscribing user:', error);
      throw error;
    }
  }

  /**
   * Send push notification to specific user
   */
  async sendToUser(userId: string, payload: NotificationPayload): Promise<void> {
    try {
      const subscriptions = await storage.getUserPushSubscriptions(userId);
      
      if (!subscriptions || subscriptions.length === 0) {
        console.log(`No push subscriptions found for user ${userId}`);
        return;
      }

      const promises = subscriptions.map(async (subscription) => {
        try {
          await webpush.sendNotification(
            subscription,
            JSON.stringify(payload),
            {
              TTL: 60, // Time to live in seconds
              urgency: 'high'
            }
          );
        } catch (error: any) {
          // Handle expired subscriptions
          if (error.statusCode === 410 || error.statusCode === 404) {
            console.log(`Removing expired subscription for user ${userId}`);
            await this.unsubscribeUser(userId, subscription.endpoint);
          } else {
            console.error(`Error sending push notification to user ${userId}:`, error);
          }
        }
      });

      await Promise.allSettled(promises);
    } catch (error) {
      console.error('Error sending push notification to user:', error);
      throw error;
    }
  }

  /**
   * Send arbitrage alert to user
   */
  async sendArbitrageAlert(
    userId: string, 
    opportunity: {
      sport: string;
      event: string;
      profit: number;
      bookmakers: string[];
      expiresIn: number;
    }
  ): Promise<void> {
    const payload: NotificationPayload = {
      title: `🚨 Arbitrage Alert: ${opportunity.profit.toFixed(1)}% Profit!`,
      body: `${opportunity.event} - ${opportunity.sport}\nExpires in ${opportunity.expiresIn}s`,
      icon: '/icons/arbitrage-alert.png',
      badge: '/icons/badge.png',
      tag: 'arbitrage-alert',
      data: {
        type: 'arbitrage',
        opportunityId: `${opportunity.sport}-${Date.now()}`,
        profit: opportunity.profit,
        sport: opportunity.sport,
        event: opportunity.event,
        bookmakers: opportunity.bookmakers,
        url: '/opportunities'
      },
      actions: [
        {
          action: 'view',
          title: 'View Opportunity',
          icon: '/icons/view.png'
        },
        {
          action: 'execute',
          title: 'Auto Execute',
          icon: '/icons/execute.png'
        }
      ]
    };

    await this.sendToUser(userId, payload);
  }

  /**
   * Send portfolio update notification
   */
  async sendPortfolioUpdate(
    userId: string,
    update: {
      type: 'profit' | 'loss' | 'milestone';
      amount: number;
      totalValue: number;
      change: number;
    }
  ): Promise<void> {
    const isProfit = update.type === 'profit' || update.amount > 0;
    const emoji = isProfit ? '📈' : '📉';
    const action = isProfit ? 'gained' : 'lost';

    const payload: NotificationPayload = {
      title: `${emoji} Portfolio Update`,
      body: `You've ${action} €${Math.abs(update.amount).toFixed(2)} today\nTotal: €${update.totalValue.toFixed(2)} (${update.change > 0 ? '+' : ''}${update.change.toFixed(1)}%)`,
      icon: '/icons/portfolio.png',
      badge: '/icons/badge.png',
      tag: 'portfolio-update',
      data: {
        type: 'portfolio',
        amount: update.amount,
        totalValue: update.totalValue,
        change: update.change,
        url: '/portfolio'
      },
      actions: [
        {
          action: 'view-portfolio',
          title: 'View Portfolio',
          icon: '/icons/portfolio.png'
        }
      ]
    };

    await this.sendToUser(userId, payload);
  }

  /**
   * Send market alert notification
   */
  async sendMarketAlert(
    userId: string,
    alert: {
      type: 'odds_change' | 'new_market' | 'closing_line';
      sport: string;
      event: string;
      description: string;
      severity: 'low' | 'medium' | 'high';
    }
  ): Promise<void> {
    const severityEmojis = {
      low: 'ℹ️',
      medium: '⚠️',
      high: '🚨'
    };

    const payload: NotificationPayload = {
      title: `${severityEmojis[alert.severity]} Market Alert`,
      body: `${alert.event} - ${alert.sport}\n${alert.description}`,
      icon: '/icons/market-alert.png',
      badge: '/icons/badge.png',
      tag: `market-alert-${alert.severity}`,
      data: {
        type: 'market_alert',
        sport: alert.sport,
        event: alert.event,
        severity: alert.severity,
        url: '/opportunities'
      },
      actions: [
        {
          action: 'view-market',
          title: 'View Market',
          icon: '/icons/market.png'
        }
      ]
    };

    await this.sendToUser(userId, payload);
  }

  /**
   * Send system notification
   */
  async sendSystemNotification(
    userId: string,
    notification: {
      type: 'maintenance' | 'update' | 'security' | 'general';
      title: string;
      message: string;
      priority: 'low' | 'medium' | 'high';
    }
  ): Promise<void> {
    const priorityEmojis = {
      low: 'ℹ️',
      medium: '⚠️',
      high: '🚨'
    };

    const payload: NotificationPayload = {
      title: `${priorityEmojis[notification.priority]} ${notification.title}`,
      body: notification.message,
      icon: '/icons/system.png',
      badge: '/icons/badge.png',
      tag: `system-${notification.type}`,
      data: {
        type: 'system',
        category: notification.type,
        priority: notification.priority,
        url: '/notifications-center'
      }
    };

    await this.sendToUser(userId, payload);
  }

  /**
   * Broadcast notification to all users
   */
  async broadcastToAllUsers(payload: NotificationPayload): Promise<void> {
    try {
      const allSubscriptions = await storage.getAllPushSubscriptions();
      
      const promises = allSubscriptions.map(async ({ userId, subscription }) => {
        try {
          await webpush.sendNotification(
            subscription,
            JSON.stringify(payload),
            {
              TTL: 300, // 5 minutes TTL for broadcasts
              urgency: 'normal'
            }
          );
        } catch (error: any) {
          if (error.statusCode === 410 || error.statusCode === 404) {
            await this.unsubscribeUser(userId, subscription.endpoint);
          }
        }
      });

      await Promise.allSettled(promises);
      console.log(`Broadcast notification sent to ${allSubscriptions.length} users`);
    } catch (error) {
      console.error('Error broadcasting notification:', error);
      throw error;
    }
  }

  /**
   * Send notification based on user preferences
   */
  async sendSmartNotification(
    userId: string,
    type: string,
    payload: NotificationPayload
  ): Promise<void> {
    try {
      const preferences = await storage.getUserNotificationPreferences(userId);
      
      if (!preferences) {
        console.log(`No notification preferences found for user ${userId}`);
        return;
      }

      // Check if user wants this type of notification
      const shouldSend = this.shouldSendNotification(type, preferences);
      
      if (!shouldSend) {
        console.log(`User ${userId} has disabled ${type} notifications`);
        return;
      }

      // Apply user's preferred delivery method
      if (preferences.pushEnabled) {
        await this.sendToUser(userId, payload);
      }

      // Also save to in-app notifications if enabled
      if (preferences.inAppEnabled) {
        await storage.saveInAppNotification(userId, {
          type,
          title: payload.title,
          body: payload.body,
          data: payload.data,
          createdAt: new Date()
        });
      }

    } catch (error) {
      console.error('Error sending smart notification:', error);
      throw error;
    }
  }

  private shouldSendNotification(type: string, preferences: any): boolean {
    const typeMapping: { [key: string]: string } = {
      'arbitrage': 'arbitrageAlerts',
      'portfolio': 'portfolioUpdates',
      'market_alert': 'marketAlerts',
      'system': 'systemNotifications',
      'news': 'newsUpdates'
    };

    const prefKey = typeMapping[type];
    return prefKey ? preferences[prefKey] !== false : true;
  }
}

export const pushNotificationService = new PushNotificationService();