export class OneSignalService {
  private appId: string = '';
  private apiKey: string = '';
  private baseUrl = 'https://onesignal.com/api/v1';

  constructor() {
    this.initializeService();
  }

  private initializeService() {
    const appId = process.env.ONESIGNAL_APP_ID;
    const apiKey = process.env.ONESIGNAL_API_KEY;

    if (!appId || !apiKey) {
      console.log('[ONESIGNAL] Credentials not provided - OneSignal push notifications disabled');
      return;
    }

    this.appId = appId;
    this.apiKey = apiKey;
    console.log('[ONESIGNAL] Service initialized successfully');
  }

  async sendPushNotification(playerIds: string[], sureBet: any): Promise<boolean> {
    if (!this.appId || !this.apiKey) {
      console.log('[ONESIGNAL] Service not initialized');
      return false;
    }

    try {
      const notification = {
        app_id: this.appId,
        include_player_ids: playerIds,
        headings: { en: "🚀 New SureBet Alert!" },
        contents: { 
          en: `${sureBet.sport}: ${sureBet.eventName} - ${sureBet.profitMargin}% profit` 
        },
        subtitle: { en: `Potential profit: $${(sureBet.totalStake * (sureBet.profitMargin / 100)).toFixed(2)}` },
        data: {
          type: 'surebet',
          sureBetId: sureBet.id,
          sport: sureBet.sport,
          profitMargin: sureBet.profitMargin,
          deepLink: `/surebet/${sureBet.id}`
        },
        url: `https://betflow.replit.app/surebet/${sureBet.id}`,
        ios_badgeType: "Increase",
        ios_badgeCount: 1,
        android_channel_id: "surebet-alerts",
        priority: 10,
        buttons: [
          {
            id: "open_app",
            text: "Open App",
            icon: "ic_menu_share"
          },
          {
            id: "calculate",
            text: "Calculate Stakes",
            icon: "ic_menu_info_details"
          }
        ]
      };

      const response = await fetch(`${this.baseUrl}/notifications`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Basic ${this.apiKey}`
        },
        body: JSON.stringify(notification)
      });

      if (response.ok) {
        const result = await response.json();
        console.log(`[ONESIGNAL] Push notification sent to ${playerIds.length} devices:`, result.id);
        return true;
      } else {
        const error = await response.text();
        console.error('[ONESIGNAL] Failed to send notification:', error);
        return false;
      }
    } catch (error) {
      console.error('[ONESIGNAL] Push notification error:', error);
      return false;
    }
  }

  async sendDigestNotification(playerIds: string[], digest: any): Promise<boolean> {
    if (!this.appId || !this.apiKey) return false;

    try {
      const notification = {
        app_id: this.appId,
        include_player_ids: playerIds,
        headings: { en: "📈 Daily SureBet Digest" },
        contents: { 
          en: `${digest.totalNotifications} opportunities found - $${digest.totalProfitOpportunity?.toFixed(2) || '0.00'} potential profit` 
        },
        subtitle: { en: `${digest.highPriorityCount} high priority alerts today` },
        data: {
          type: 'digest',
          digestType: digest.digestType,
          totalNotifications: digest.totalNotifications,
          deepLink: '/dashboard'
        },
        url: 'https://betflow.replit.app/dashboard',
        ios_badgeType: "SetTo",
        ios_badgeCount: digest.totalNotifications,
        android_channel_id: "digest-notifications",
        priority: 5
      };

      const response = await fetch(`${this.baseUrl}/notifications`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Basic ${this.apiKey}`
        },
        body: JSON.stringify(notification)
      });

      if (response.ok) {
        const result = await response.json();
        console.log(`[ONESIGNAL] Digest notification sent:`, result.id);
        return true;
      } else {
        console.error('[ONESIGNAL] Failed to send digest:', await response.text());
        return false;
      }
    } catch (error) {
      console.error('[ONESIGNAL] Digest notification error:', error);
      return false;
    }
  }

  async sendTestNotification(playerId: string): Promise<boolean> {
    if (!this.appId || !this.apiKey) return false;

    try {
      const notification = {
        app_id: this.appId,
        include_player_ids: [playerId],
        headings: { en: "🧪 BetFlow Test Notification" },
        contents: { en: "Your push notifications are working correctly! You'll receive real-time SureBet alerts." },
        data: {
          type: 'test',
          deepLink: '/settings'
        },
        url: 'https://betflow.replit.app/settings',
        android_channel_id: "test-notifications"
      };

      const response = await fetch(`${this.baseUrl}/notifications`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Basic ${this.apiKey}`
        },
        body: JSON.stringify(notification)
      });

      return response.ok;
    } catch (error) {
      console.error('[ONESIGNAL] Test notification error:', error);
      return false;
    }
  }

  isActive(): boolean {
    return this.appId !== '' && this.apiKey !== '';
  }
}

// Export singleton instance
export const oneSignalService = new OneSignalService();