import twilio from 'twilio';

export class WhatsAppService {
  private client: any | null = null;
  private fromNumber: string = '';

  constructor() {
    this.initializeClient();
  }

  private initializeClient() {
    const accountSid = process.env.TWILIO_ACCOUNT_SID;
    const authToken = process.env.TWILIO_AUTH_TOKEN;
    const whatsappNumber = process.env.TWILIO_WHATSAPP_NUMBER;

    if (!accountSid || !authToken || !whatsappNumber) {
      console.log('[WHATSAPP] Twilio credentials not provided - WhatsApp notifications disabled');
      return;
    }

    try {
      this.client = twilio(accountSid, authToken);
      this.fromNumber = whatsappNumber;
      console.log('[WHATSAPP] Service initialized successfully');
    } catch (error) {
      console.error('[WHATSAPP] Failed to initialize service:', error);
    }
  }

  async sendSureBetNotification(toNumber: string, sureBet: any): Promise<boolean> {
    if (!this.client) {
      console.log('[WHATSAPP] Service not initialized');
      return false;
    }

    try {
      const message = `
🚀 *BetFlow SureBet Alert*

⚽ *${sureBet.sport}* - ${sureBet.eventName}
💰 *Profit:* ${sureBet.profitMargin}%
⏰ *Expires:* ${new Date(sureBet.expiresAt).toLocaleTimeString()}

📊 *Bookmakers:*
${sureBet.legs?.map((leg: any, index: number) => 
  `${index + 1}. ${leg.bookmaker} - ${leg.selection} @ ${leg.odds}`
).join('\n') || 'Multiple bookmakers'}

💡 *Potential Profit:* $${(sureBet.totalStake * (sureBet.profitMargin / 100)).toFixed(2)}

📱 Open BetFlow: https://betflow.replit.app/surebet/${sureBet.id}

Reply STOP to unsubscribe.
      `.trim();

      await this.client.messages.create({
        from: `whatsapp:${this.fromNumber}`,
        to: `whatsapp:${toNumber}`,
        body: message
      });

      console.log(`[WHATSAPP] SureBet notification sent to ${toNumber}`);
      return true;
    } catch (error) {
      console.error('[WHATSAPP] Failed to send notification:', error);
      return false;
    }
  }

  async sendDigestNotification(toNumber: string, digest: any): Promise<boolean> {
    if (!this.client) return false;

    try {
      const message = `
📈 *BetFlow Daily Digest*

📅 ${new Date().toLocaleDateString()}

📊 *Summary:*
• Opportunities: ${digest.totalNotifications}
• High Priority: ${digest.highPriorityCount}
• Profit Potential: $${digest.totalProfitOpportunity?.toFixed(2) || '0.00'}

🎯 *Top 5 Opportunities:*
${digest.topOpportunities?.map((bet: any, index: number) => 
  `${index + 1}. ${bet.eventName} - ${bet.profitMargin}%`
).slice(0, 5).join('\n') || 'No opportunities found'}

📱 Open BetFlow app for full details!

Reply STOP to unsubscribe.
      `.trim();

      await this.client.messages.create({
        from: `whatsapp:${this.fromNumber}`,
        to: `whatsapp:${toNumber}`,
        body: message
      });

      console.log(`[WHATSAPP] Digest sent to ${toNumber}`);
      return true;
    } catch (error) {
      console.error('[WHATSAPP] Failed to send digest:', error);
      return false;
    }
  }

  async sendTestMessage(toNumber: string): Promise<boolean> {
    if (!this.client) return false;

    try {
      const message = `
🧪 *BetFlow WhatsApp Test*

Your WhatsApp notifications are working correctly!

You'll receive:
• Real-time SureBet alerts
• Daily/hourly digests
• Important updates

📱 BetFlow App: https://betflow.replit.app

Reply STOP to unsubscribe.
      `.trim();

      await this.client.messages.create({
        from: `whatsapp:${this.fromNumber}`,
        to: `whatsapp:${toNumber}`,
        body: message
      });

      return true;
    } catch (error) {
      console.error('[WHATSAPP] Test message failed:', error);
      return false;
    }
  }

  isActive(): boolean {
    return this.client !== null;
  }
}

// Export singleton instance
export const whatsAppService = new WhatsAppService();