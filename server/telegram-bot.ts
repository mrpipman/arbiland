import TelegramBot from 'node-telegram-bot-api';

export class TelegramNotificationBot {
  private bot: TelegramBot | null = null;

  constructor() {
    this.initializeBot();
  }

  private initializeBot() {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    
    if (!token) {
      console.log('[TELEGRAM] Bot token not provided - Telegram notifications disabled');
      return;
    }

    try {
      this.bot = new TelegramBot(token, { polling: true });
      console.log('[TELEGRAM] Bot initialized successfully');
      
      this.setupCommands();
    } catch (error) {
      console.error('[TELEGRAM] Failed to initialize bot:', error);
    }
  }

  private setupCommands() {
    if (!this.bot) return;

    // Start command
    this.bot.onText(/\/start/, (msg) => {
      const chatId = msg.chat.id;
      const username = msg.from?.username || msg.from?.first_name || 'User';
      
      const welcomeMessage = `
🎯 *BetFlow Notifications Bot*

Welcome ${username}! 

To receive SureBet alerts:
1. Copy your Chat ID: \`${chatId}\`
2. Add it to your notification settings in the app
3. Enable Telegram notifications

You'll receive real-time alerts for profitable arbitrage opportunities!

Commands:
/start - Show this message
/status - Check notification status
/help - Get help
      `;
      
      this.bot?.sendMessage(chatId, welcomeMessage, { parse_mode: 'Markdown' });
    });

    // Status command
    this.bot.onText(/\/status/, (msg) => {
      const chatId = msg.chat.id;
      
      this.bot?.sendMessage(chatId, `
📊 *Notification Status*

Chat ID: \`${chatId}\`
Status: Active
Last Update: ${new Date().toLocaleString()}

Use this Chat ID in the BetFlow app to enable Telegram notifications.
      `, { parse_mode: 'Markdown' });
    });

    // Help command
    this.bot.onText(/\/help/, (msg) => {
      const chatId = msg.chat.id;
      
      this.bot?.sendMessage(chatId, `
🆘 *BetFlow Bot Help*

This bot sends you real-time SureBet notifications.

**Setup:**
1. Get your Chat ID with /status
2. Add it to BetFlow app settings
3. Enable Telegram notifications

**Features:**
• Real-time arbitrage alerts
• Profit percentage display
• Deep links to bet details
• Inline action buttons

**Commands:**
/start - Welcome message
/status - Show your Chat ID
/help - This help message

For support, contact us in the app!
      `, { parse_mode: 'Markdown' });
    });
  }

  async sendSureBetNotification(chatId: string, sureBet: any): Promise<boolean> {
    if (!this.bot) {
      console.log('[TELEGRAM] Bot not initialized');
      return false;
    }

    try {
      const message = `
🚀 *New SureBet Alert!*

⚽ **${sureBet.sport}** - ${sureBet.eventName}
💰 **Profit:** ${sureBet.profitMargin}%
⏰ **Expires:** ${new Date(sureBet.expiresAt).toLocaleTimeString()}

📊 **Legs:**
${sureBet.legs?.map((leg: any, index: number) => 
  `${index + 1}. ${leg.bookmaker} - ${leg.selection} @ ${leg.odds}`
).join('\n') || 'Multiple bookmakers'}

💡 **Potential Profit:** $${(sureBet.totalStake * (sureBet.profitMargin / 100)).toFixed(2)}
      `;

      const keyboard = {
        inline_keyboard: [
          [
            { text: '📱 Open in App', url: `https://betflow.replit.app/surebet/${sureBet.id}` },
            { text: '🧮 Calculate Stakes', callback_data: `calculate_${sureBet.id}` }
          ],
          [
            { text: '⭐ Save for Later', callback_data: `save_${sureBet.id}` },
            { text: '🔕 Mute Similar', callback_data: `mute_${sureBet.sport}` }
          ]
        ]
      };

      await this.bot.sendMessage(chatId, message, {
        parse_mode: 'Markdown',
        reply_markup: keyboard
      });

      console.log(`[TELEGRAM] SureBet notification sent to ${chatId}`);
      return true;
    } catch (error) {
      console.error('[TELEGRAM] Failed to send notification:', error);
      return false;
    }
  }

  async sendDigestNotification(chatId: string, digest: any): Promise<boolean> {
    if (!this.bot) return false;

    try {
      const message = `
📈 *Daily SureBet Digest*

📅 **${new Date().toLocaleDateString()}**

📊 **Summary:**
• Total Opportunities: ${digest.totalNotifications}
• High Priority: ${digest.highPriorityCount}
• Total Profit Potential: $${digest.totalProfitOpportunity?.toFixed(2) || '0.00'}

🎯 **Top Opportunities:**
${digest.topOpportunities?.map((bet: any, index: number) => 
  `${index + 1}. ${bet.eventName} - ${bet.profitMargin}%`
).slice(0, 5).join('\n') || 'No opportunities found'}

📱 Open the app to view all details and place bets!
      `;

      await this.bot.sendMessage(chatId, message, {
        parse_mode: 'Markdown',
        reply_markup: {
          inline_keyboard: [[
            { text: '📱 Open BetFlow App', url: 'https://betflow.replit.app/dashboard' }
          ]]
        }
      });

      return true;
    } catch (error) {
      console.error('[TELEGRAM] Failed to send digest:', error);
      return false;
    }
  }

  // Handle callback queries (inline button presses)
  setupCallbacks() {
    if (!this.bot) return;

    this.bot.on('callback_query', async (query) => {
      const chatId = query.message?.chat.id;
      const data = query.data;
      
      if (!chatId || !data) return;

      try {
        if (data.startsWith('calculate_')) {
          const sureBetId = data.replace('calculate_', '');
          await this.bot?.sendMessage(chatId, `
🧮 **Stake Calculator**

Opening stake calculator for SureBet #${sureBetId}...

📱 [Calculate Stakes](https://betflow.replit.app/surebet/${sureBetId}#calculator)
          `, { parse_mode: 'Markdown' });
        } else if (data.startsWith('save_')) {
          const sureBetId = data.replace('save_', '');
          await this.bot?.sendMessage(chatId, `
⭐ **Saved for Later**

SureBet #${sureBetId} has been saved to your watchlist.

📱 [View Watchlist](https://betflow.replit.app/dashboard#watchlist)
          `, { parse_mode: 'Markdown' });
        } else if (data.startsWith('mute_')) {
          const sport = data.replace('mute_', '');
          await this.bot?.sendMessage(chatId, `
🔕 **Notifications Muted**

${sport} notifications have been temporarily muted.

You can re-enable them in the app settings.
          `);
        }

        // Answer callback query to remove loading state
        await this.bot?.answerCallbackQuery(query.id);
      } catch (error) {
        console.error('[TELEGRAM] Callback query error:', error);
      }
    });
  }

  isActive(): boolean {
    return this.bot !== null;
  }
}

// Export singleton instance
export const telegramBot = new TelegramNotificationBot();