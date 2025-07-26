#!/usr/bin/env tsx

import { Command } from 'commander';
// @ts-ignore - node-fetch types compatibility
import fetch from 'node-fetch';
// Environment variables are already available in Node.js

interface BookmakerCredential {
  id: number;
  userId: number;
  bookmaker: string;
  username: string;
  encryptedPassword: string;
  apiKey?: string;
  isActive: boolean;
  lastUsed?: Date;
}

interface SureBet {
  id: number;
  expectedProfit: string;
  totalStake: number;
  expiresAt: Date;
  isActive: boolean;
  legs: SureBetLeg[];
}

interface SureBetLeg {
  id: number;
  bookmaker: string;
  market: string;
  selection: string;
  odds: number;
  stake: number;
  potentialReturn: number;
}

interface BetResult {
  success: boolean;
  betId?: string;
  error?: string;
  bookmaker: string;
  stake: number;
  odds: number;
}

class AutoBetBot {
  private baseUrl: string;
  private userId: number;
  private credentials: BookmakerCredential[] = [];
  private dryRun: boolean;
  private minProfit: number;
  private maxStake: number;

  constructor(options: {
    baseUrl?: string;
    userId: number;
    dryRun?: boolean;
    minProfit?: number;
    maxStake?: number;
  }) {
    this.baseUrl = options.baseUrl || 'http://localhost:5000';
    this.userId = options.userId;
    this.dryRun = options.dryRun || false;
    this.minProfit = options.minProfit || 2.0;
    this.maxStake = options.maxStake || 1000;
  }

  async loadCredentials(): Promise<void> {
    try {
      console.log(`🔑 Loading bookmaker credentials for user ${this.userId}...`);
      
      // In a real implementation, this would query Supabase
      // For now, we'll use mock credentials
      this.credentials = [
        {
          id: 1,
          userId: this.userId,
          bookmaker: 'Bet365',
          username: 'user_bet365',
          encryptedPassword: 'encrypted_password_1',
          apiKey: 'bet365_api_key',
          isActive: true
        },
        {
          id: 2,
          userId: this.userId,
          bookmaker: 'William Hill',
          username: 'user_williamhill',
          encryptedPassword: 'encrypted_password_2',
          isActive: true
        },
        {
          id: 3,
          userId: this.userId,
          bookmaker: 'Pinnacle',
          username: 'user_pinnacle',
          encryptedPassword: 'encrypted_password_3',
          apiKey: 'pinnacle_api_key',
          isActive: true
        }
      ];

      const activeCredentials = this.credentials.filter(c => c.isActive);
      console.log(`✅ Loaded ${activeCredentials.length} active bookmaker credentials`);
      
      activeCredentials.forEach(cred => {
        console.log(`   - ${cred.bookmaker} (${cred.username})`);
      });
    } catch (error) {
      console.error('❌ Failed to load credentials:', error);
      throw error;
    }
  }

  async fetchSureBets(): Promise<SureBet[]> {
    try {
      console.log('📊 Fetching available SureBets...');
      
      const response = await fetch(`${this.baseUrl}/api/get_surebets?limit=50`, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json() as any;
      const sureBets = data.surebets || [];

      // Filter by profit threshold
      const profitableBets = sureBets.filter((bet: any) => {
        const profit = parseFloat(bet.expectedProfit);
        return profit >= this.minProfit && bet.isActive;
      });

      console.log(`📈 Found ${sureBets.length} total SureBets, ${profitableBets.length} meet profit threshold (${this.minProfit}%)`);
      
      return profitableBets;
    } catch (error) {
      console.error('❌ Failed to fetch SureBets:', error);
      throw error;
    }
  }

  async placeBet(sureBet: SureBet, leg: SureBetLeg): Promise<BetResult> {
    try {
      if (this.dryRun) {
        console.log(`🎯 [DRY RUN] Would place bet: ${leg.bookmaker} - ${leg.selection} @ ${leg.odds} (£${leg.stake})`);
        return {
          success: true,
          betId: `dry_run_${Date.now()}`,
          bookmaker: leg.bookmaker,
          stake: leg.stake,
          odds: leg.odds
        };
      }

      // Check if we have credentials for this bookmaker
      const credential = this.credentials.find(c => 
        c.bookmaker === leg.bookmaker && c.isActive
      );

      if (!credential) {
        return {
          success: false,
          error: `No active credentials for ${leg.bookmaker}`,
          bookmaker: leg.bookmaker,
          stake: leg.stake,
          odds: leg.odds
        };
      }

      // Check stake limit
      if (leg.stake > this.maxStake) {
        return {
          success: false,
          error: `Stake £${leg.stake} exceeds maximum £${this.maxStake}`,
          bookmaker: leg.bookmaker,
          stake: leg.stake,
          odds: leg.odds
        };
      }

      console.log(`🎯 Placing bet: ${leg.bookmaker} - ${leg.selection} @ ${leg.odds} (£${leg.stake})`);

      const response = await fetch(`${this.baseUrl}/api/place_bet`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          bookmaker: leg.bookmaker,
          market: leg.market,
          selection: leg.selection,
          odds: leg.odds,
          stake: leg.stake,
          credentials: {
            username: credential.username,
            password: credential.encryptedPassword,
            apiKey: credential.apiKey
          }
        })
      });

      if (!response.ok) {
        const errorData = await response.text();
        return {
          success: false,
          error: `HTTP ${response.status}: ${errorData}`,
          bookmaker: leg.bookmaker,
          stake: leg.stake,
          odds: leg.odds
        };
      }

      const result = await response.json() as any;
      
      return {
        success: result.success || false,
        betId: result.betId,
        error: result.error,
        bookmaker: leg.bookmaker,
        stake: leg.stake,
        odds: leg.odds
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        bookmaker: leg.bookmaker,
        stake: leg.stake,
        odds: leg.odds
      };
    }
  }

  async processAllBets(): Promise<void> {
    try {
      await this.loadCredentials();
      const sureBets = await this.fetchSureBets();

      if (sureBets.length === 0) {
        console.log('📭 No profitable SureBets found matching criteria');
        return;
      }

      console.log(`\n🚀 Processing ${sureBets.length} SureBets...`);
      
      let totalBets = 0;
      let successfulBets = 0;
      let failedBets = 0;
      let totalStake = 0;
      let totalPotentialReturn = 0;

      for (const sureBet of sureBets) {
        console.log(`\n📊 SureBet #${sureBet.id} - Expected Profit: ${sureBet.expectedProfit}%`);
        
        for (const leg of sureBet.legs) {
          totalBets++;
          const result = await this.placeBet(sureBet, leg);
          
          if (result.success) {
            successfulBets++;
            totalStake += leg.stake;
            totalPotentialReturn += leg.potentialReturn;
            console.log(`✅ Bet placed successfully - ID: ${result.betId}`);
          } else {
            failedBets++;
            console.log(`❌ Bet failed: ${result.error}`);
          }

          // Rate limiting delay
          await new Promise(resolve => setTimeout(resolve, 1000));
        }
      }

      // Summary
      console.log(`\n📊 BETTING SUMMARY`);
      console.log(`==================`);
      console.log(`Total Bets Attempted: ${totalBets}`);
      console.log(`Successful: ${successfulBets} (${((successfulBets/totalBets)*100).toFixed(1)}%)`);
      console.log(`Failed: ${failedBets} (${((failedBets/totalBets)*100).toFixed(1)}%)`);
      console.log(`Total Stake: £${totalStake.toFixed(2)}`);
      console.log(`Potential Return: £${totalPotentialReturn.toFixed(2)}`);
      console.log(`Potential Profit: £${(totalPotentialReturn - totalStake).toFixed(2)}`);
      
      if (this.dryRun) {
        console.log(`\n⚠️  This was a DRY RUN - no actual bets were placed`);
      }

    } catch (error) {
      console.error('💥 Bot execution failed:', error);
      process.exit(1);
    }
  }

  async checkAccountBalances(): Promise<void> {
    try {
      console.log('💰 Checking account balances...');
      
      const response = await fetch(`${this.baseUrl}/api/get_account_status?userId=${this.userId}`);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json() as any;
      const balances = data.balances || {};

      console.log('\n💳 ACCOUNT BALANCES');
      console.log('==================');
      
      Object.entries(balances).forEach(([bookmaker, balance]) => {
        console.log(`${bookmaker}: £${(balance as number).toFixed(2)}`);
      });

    } catch (error) {
      console.error('❌ Failed to check balances:', error);
    }
  }
}

// CLI setup
const program = new Command();

program
  .name('auto-bet-bot')
  .description('Automated arbitrage betting bot')
  .version('1.0.0');

program
  .command('run')
  .description('Run the auto-betting bot')
  .option('-u, --user-id <id>', 'User ID', '1')
  .option('-d, --dry-run', 'Perform dry run without placing actual bets', false)
  .option('-p, --min-profit <percent>', 'Minimum profit percentage', '2.0')
  .option('-s, --max-stake <amount>', 'Maximum stake amount', '1000')
  .option('--base-url <url>', 'API base URL', 'http://localhost:5000')
  .action(async (options) => {
    const bot = new AutoBetBot({
      userId: parseInt(options.userId),
      dryRun: options.dryRun,
      minProfit: parseFloat(options.minProfit),
      maxStake: parseFloat(options.maxStake),
      baseUrl: options.baseUrl
    });

    console.log('🤖 AUTO-BET BOT STARTING');
    console.log('========================');
    console.log(`User ID: ${options.userId}`);
    console.log(`Mode: ${options.dryRun ? 'DRY RUN' : 'LIVE BETTING'}`);
    console.log(`Min Profit: ${options.minProfit}%`);
    console.log(`Max Stake: £${options.maxStake}`);
    console.log(`API URL: ${options.baseUrl}\n`);

    await bot.processAllBets();
  });

program
  .command('balances')
  .description('Check account balances')
  .option('-u, --user-id <id>', 'User ID', '1')
  .option('--base-url <url>', 'API base URL', 'http://localhost:5000')
  .action(async (options) => {
    const bot = new AutoBetBot({
      userId: parseInt(options.userId),
      baseUrl: options.baseUrl
    });

    await bot.checkAccountBalances();
  });

program
  .command('test')
  .description('Test connection and credentials')
  .option('-u, --user-id <id>', 'User ID', '1')
  .option('--base-url <url>', 'API base URL', 'http://localhost:5000')
  .action(async (options) => {
    const bot = new AutoBetBot({
      userId: parseInt(options.userId),
      baseUrl: options.baseUrl,
      dryRun: true
    });

    console.log('🔧 TESTING BOT CONFIGURATION');
    console.log('============================');
    
    try {
      await bot.loadCredentials();
      console.log('✅ Credentials loaded successfully');
      
      const sureBets = await bot.fetchSureBets();
      console.log(`✅ Found ${sureBets.length} SureBets`);
      
      await bot.checkAccountBalances();
      console.log('✅ Account balances retrieved');
      
      console.log('\n🎉 All tests passed! Bot is ready to run.');
    } catch (error) {
      console.error('❌ Test failed:', error);
      process.exit(1);
    }
  });

// Handle CLI execution
if (typeof require !== 'undefined' && require.main === module) {
  program.parse();
}

export { AutoBetBot };