import { CacheManager } from '../cache';

export interface BookmakerAccount {
  accountId: string;
  providerId: string;
  credentials: {
    username: string;
    encryptedPassword: string;
    sessionToken?: string;
    lastLogin?: Date;
  };
  settings: {
    maxStake: number;
    dailyLimit: number;
    isActive: boolean;
  };
}

export interface BetExecutionParams {
  userId: string;
  accountId: string;
  marketId: string;
  stake: number;
  odds: number;
  side: 'back' | 'lay';
  selection: string;
}

export interface BetExecutionResult {
  success: boolean;
  betId?: string;
  message: string;
  timestamp: Date;
  accountId: string;
  error?: string;
  retryCount?: number;
}

export interface ExecutionStatus {
  totalBets: number;
  successCount: number;
  failureCount: number;
  byAccount: Record<string, {
    success: number;
    failures: number;
    lastActivity: Date;
  }>;
}

export class BetExecutor {
  private concurrencyLimit = 5;
  private retryAttempts = 3;
  private retryBaseDelay = 1000;
  
  async executeBet(params: BetExecutionParams): Promise<BetExecutionResult> {
    const startTime = Date.now();
    let retryCount = 0;
    
    while (retryCount < this.retryAttempts) {
      try {
        // Get account details
        const account = await this.getAccount(params.accountId);
        if (!account) {
          return {
            success: false,
            message: 'Account not found',
            timestamp: new Date(),
            accountId: params.accountId,
            error: 'ACCOUNT_NOT_FOUND'
          };
        }

        // Validate market and odds
        const validationResult = await this.validateMarket(params.marketId, params.odds);
        if (!validationResult.valid) {
          return {
            success: false,
            message: validationResult.reason || 'Market validation failed',
            timestamp: new Date(),
            accountId: params.accountId,
            error: 'MARKET_INVALID'
          };
        }

        // Execute bet via provider
        const result = await this.executeViaProvider(account, params);
        
        // Log execution
        await this.logExecution(params, result, retryCount);
        
        return {
          ...result,
          retryCount,
          timestamp: new Date()
        };
        
      } catch (error) {
        retryCount++;
        const delay = this.retryBaseDelay * Math.pow(2, retryCount - 1);
        
        console.error(`Bet execution failed (attempt ${retryCount}):`, error);
        
        if (retryCount < this.retryAttempts) {
          await new Promise(resolve => setTimeout(resolve, delay));
          continue;
        }
        
        return {
          success: false,
          message: `Execution failed after ${retryCount} attempts`,
          timestamp: new Date(),
          accountId: params.accountId,
          error: error instanceof Error ? error.message : 'UNKNOWN_ERROR',
          retryCount
        };
      }
    }

    // Should never reach here, but TypeScript requires it
    return {
      success: false,
      message: 'Unexpected execution path',
      timestamp: new Date(),
      accountId: params.accountId,
      error: 'UNEXPECTED_ERROR'
    };
  }

  private async getAccount(accountId: string): Promise<BookmakerAccount | null> {
    // In production, this would fetch from encrypted database
    const cacheKey = `account:${accountId}`;
    return await CacheManager.get(cacheKey);
  }

  private async validateMarket(marketId: string, expectedOdds: number): Promise<{valid: boolean, reason?: string}> {
    // Mock validation - in production would check real market data
    const randomFactor = Math.random();
    
    if (randomFactor < 0.1) {
      return { valid: false, reason: 'Market closed' };
    }
    
    if (randomFactor < 0.2) {
      return { valid: false, reason: 'Odds changed significantly' };
    }
    
    return { valid: true };
  }

  private async executeViaProvider(account: BookmakerAccount, params: BetExecutionParams): Promise<BetExecutionResult> {
    // Mock provider execution - in production would use real APIs
    const providers = {
      'bet365': this.executeBet365,
      'pinnacle': this.executePinnacle,
      'williamhill': this.executeWilliamHill
    };

    const provider = providers[account.providerId as keyof typeof providers];
    if (!provider) {
      throw new Error(`Provider ${account.providerId} not supported`);
    }

    return await provider.call(this, account, params);
  }

  private async executeBet365(account: BookmakerAccount, params: BetExecutionParams): Promise<BetExecutionResult> {
    // Mock Bet365 API call
    const success = Math.random() > 0.15; // 85% success rate
    
    return {
      success,
      betId: success ? `bet365_${Date.now()}_${Math.random().toString(36).substr(2, 9)}` : undefined,
      message: success ? 'Bet placed successfully via Bet365' : 'Bet365 API error',
      timestamp: new Date(),
      accountId: params.accountId,
      error: success ? undefined : 'BET365_API_ERROR'
    };
  }

  private async executePinnacle(account: BookmakerAccount, params: BetExecutionParams): Promise<BetExecutionResult> {
    // Mock Pinnacle API call
    const success = Math.random() > 0.08; // 92% success rate
    
    return {
      success,
      betId: success ? `pinnacle_${Date.now()}_${Math.random().toString(36).substr(2, 9)}` : undefined,
      message: success ? 'Bet placed successfully via Pinnacle' : 'Pinnacle API error',
      timestamp: new Date(),
      accountId: params.accountId,
      error: success ? undefined : 'PINNACLE_API_ERROR'
    };
  }

  private async executeWilliamHill(account: BookmakerAccount, params: BetExecutionParams): Promise<BetExecutionResult> {
    // Mock William Hill API call
    const success = Math.random() > 0.12; // 88% success rate
    
    return {
      success,
      betId: success ? `whill_${Date.now()}_${Math.random().toString(36).substr(2, 9)}` : undefined,
      message: success ? 'Bet placed successfully via William Hill' : 'William Hill API error',
      timestamp: new Date(),
      accountId: params.accountId,
      error: success ? undefined : 'WILLIAM_HILL_API_ERROR'
    };
  }

  private async logExecution(params: BetExecutionParams, result: BetExecutionResult, retryCount: number): Promise<void> {
    const logData = {
      userId: params.userId,
      accountId: params.accountId,
      marketId: params.marketId,
      stake: params.stake,
      odds: params.odds,
      success: result.success,
      betId: result.betId,
      error: result.error,
      retryCount,
      timestamp: new Date()
    };

    console.log('[BET_EXECUTOR]', JSON.stringify(logData));
    
    // Store in cache for execution status
    const statusKey = `execution_status:${params.userId}`;
    const currentStatus: ExecutionStatus = await CacheManager.get(statusKey) as ExecutionStatus || { totalBets: 0, successCount: 0, failureCount: 0, byAccount: {} };
    
    currentStatus.totalBets++;
    if (result.success) {
      currentStatus.successCount++;
    } else {
      currentStatus.failureCount++;
    }
    
    if (!currentStatus.byAccount[params.accountId]) {
      currentStatus.byAccount[params.accountId] = { success: 0, failures: 0, lastActivity: new Date() };
    }
    
    if (result.success) {
      currentStatus.byAccount[params.accountId].success++;
    } else {
      currentStatus.byAccount[params.accountId].failures++;
    }
    currentStatus.byAccount[params.accountId].lastActivity = new Date();
    
    await CacheManager.set(statusKey, currentStatus, 24 * 60 * 60); // 24 hours
  }

  async getExecutionStatus(userId: string): Promise<ExecutionStatus> {
    const statusKey = `execution_status:${userId}`;
    const status = await CacheManager.get(statusKey) as ExecutionStatus;
    
    return status || {
      totalBets: 0,
      successCount: 0,
      failureCount: 0,
      byAccount: {}
    };
  }

  async getBettingStatus(userId: string): Promise<any> {
    const status = await this.getExecutionStatus(userId);
    
    return {
      userId,
      isActive: true,
      dailyLimit: 1000,
      usedToday: status.totalBets,
      cooldownUntil: null,
      lastActivity: new Date(),
      executionStats: status
    };
  }
}

export const betExecutor = new BetExecutor();