import type { Express } from "express";
import { getRedisClient } from "../db";
import { trackAnalyticsEvent } from "../analytics-tracker";

interface PaymentMethodConfig {
  id: string;
  name: string;
  type: 'card' | 'ewallet' | 'bank_transfer' | 'crypto';
  isActive: boolean;
  preferences: {
    maxAmtPerMethod: number;
    maxFreqPerMethod: number;
    priority: number;
  };
}

interface PaymentMethodStats extends PaymentMethodConfig {
  dailyUsage: number;
  dailyAmount: number;
  monthlyUsage: number;
  monthlyAmount: number;
  lastUsed: string;
}

interface PaymentRecommendation {
  methodId: string;
  method: PaymentMethodStats;
  score: number;
  reasons: string[];
  utilizationRatio: number;
  amountRatio: number;
  isRecommended: boolean;
}

class PaymentMethodManager {
  private redis: any;
  private defaultMethods: PaymentMethodConfig[] = [
    {
      id: 'visa_card',
      name: 'Visa *1234',
      type: 'card',
      isActive: true,
      preferences: {
        maxAmtPerMethod: 1000,
        maxFreqPerMethod: 5,
        priority: 1
      }
    },
    {
      id: 'mastercard',
      name: 'Mastercard *5678',
      type: 'card',
      isActive: true,
      preferences: {
        maxAmtPerMethod: 1500,
        maxFreqPerMethod: 7,
        priority: 2
      }
    },
    {
      id: 'paypal',
      name: 'PayPal',
      type: 'ewallet',
      isActive: true,
      preferences: {
        maxAmtPerMethod: 2000,
        maxFreqPerMethod: 10,
        priority: 3
      }
    },
    {
      id: 'skrill',
      name: 'Skrill',
      type: 'ewallet',
      isActive: true,
      preferences: {
        maxAmtPerMethod: 800,
        maxFreqPerMethod: 6,
        priority: 4
      }
    },
    {
      id: 'bank_transfer',
      name: 'Bonifico Bancario',
      type: 'bank_transfer',
      isActive: true,
      preferences: {
        maxAmtPerMethod: 5000,
        maxFreqPerMethod: 3,
        priority: 5
      }
    },
    {
      id: 'bitcoin',
      name: 'Bitcoin',
      type: 'crypto',
      isActive: false, // Disabled by default
      preferences: {
        maxAmtPerMethod: 3000,
        maxFreqPerMethod: 4,
        priority: 6
      }
    }
  ];

  private async getRedisClient() {
    if (!this.redis) {
      try {
        this.redis = await getRedisClient();
      } catch (error) {
        console.error('[PAYMENT] Redis connection failed:', error);
        this.redis = null;
      }
    }
    return this.redis;
  }

  /**
   * Get today's date key for Redis storage
   */
  private getTodayKey(): string {
    return new Date().toISOString().split('T')[0]; // YYYY-MM-DD
  }

  /**
   * Get this month's key for Redis storage
   */
  private getMonthKey(): string {
    return new Date().toISOString().substring(0, 7); // YYYY-MM
  }

  /**
   * Get payment method statistics from Redis
   */
  private async getMethodStats(methodId: string): Promise<{
    dailyUsage: number;
    dailyAmount: number;
    monthlyUsage: number;
    monthlyAmount: number;
    lastUsed: string;
  }> {
    const redis = await this.getRedisClient();
    if (!redis) {
      return {
        dailyUsage: 0,
        dailyAmount: 0,
        monthlyUsage: 0,
        monthlyAmount: 0,
        lastUsed: ''
      };
    }

    try {
      const todayKey = this.getTodayKey();
      const monthKey = this.getMonthKey();

      const [dailyStats, monthlyStats, lastUsed] = await Promise.all([
        redis.hgetall(`payment:${methodId}:daily:${todayKey}`),
        redis.hgetall(`payment:${methodId}:monthly:${monthKey}`),
        redis.get(`payment:${methodId}:last_used`)
      ]);

      return {
        dailyUsage: parseInt(dailyStats.usage || '0'),
        dailyAmount: parseFloat(dailyStats.amount || '0'),
        monthlyUsage: parseInt(monthlyStats.usage || '0'),
        monthlyAmount: parseFloat(monthlyStats.amount || '0'),
        lastUsed: lastUsed || ''
      };
    } catch (error) {
      console.error('[PAYMENT] Error getting method stats:', error);
      return {
        dailyUsage: 0,
        dailyAmount: 0,
        monthlyUsage: 0,
        monthlyAmount: 0,
        lastUsed: ''
      };
    }
  }

  /**
   * Update payment method statistics
   */
  private async updateMethodStats(methodId: string, amount: number): Promise<void> {
    const redis = await this.getRedisClient();
    if (!redis) return;

    try {
      const todayKey = this.getTodayKey();
      const monthKey = this.getMonthKey();
      const now = new Date().toISOString();

      // Update daily stats
      await redis.hincrby(`payment:${methodId}:daily:${todayKey}`, 'usage', 1);
      await redis.hincrbyfloat(`payment:${methodId}:daily:${todayKey}`, 'amount', amount);
      await redis.expire(`payment:${methodId}:daily:${todayKey}`, 24 * 60 * 60); // 24 hours

      // Update monthly stats
      await redis.hincrby(`payment:${methodId}:monthly:${monthKey}`, 'usage', 1);
      await redis.hincrbyfloat(`payment:${methodId}:monthly:${monthKey}`, 'amount', amount);
      await redis.expire(`payment:${methodId}:monthly:${monthKey}`, 31 * 24 * 60 * 60); // 31 days

      // Update last used timestamp
      await redis.setex(`payment:${methodId}:last_used`, 30 * 24 * 60 * 60, now); // 30 days

      console.log(`[PAYMENT] Updated stats for ${methodId}: +€${amount}, +1 usage`);
    } catch (error) {
      console.error('[PAYMENT] Error updating method stats:', error);
    }
  }

  /**
   * Get all payment methods with current statistics
   */
  async getPaymentMethods(): Promise<PaymentMethodStats[]> {
    const methods: PaymentMethodStats[] = [];

    for (const method of this.defaultMethods) {
      const stats = await this.getMethodStats(method.id);
      
      methods.push({
        ...method,
        ...stats
      });
    }

    return methods;
  }

  /**
   * Calculate payment method recommendation based on thresholds
   */
  async getRecommendation(amount: number): Promise<PaymentRecommendation> {
    const methods = await this.getPaymentMethods();
    const activeMethods = methods.filter(m => m.isActive);

    if (activeMethods.length === 0) {
      throw new Error('No active payment methods available');
    }

    let bestMethod: PaymentMethodStats | null = null;
    let bestScore = -1;
    let bestRecommendation: PaymentRecommendation | null = null;

    for (const method of activeMethods) {
      const utilizationRatio = method.dailyUsage / method.preferences.maxFreqPerMethod;
      const amountRatio = method.dailyAmount / method.preferences.maxAmtPerMethod;
      
      // Check if method can handle the requested amount
      const wouldExceedAmount = (method.dailyAmount + amount) > method.preferences.maxAmtPerMethod;
      const wouldExceedFrequency = (method.dailyUsage + 1) > method.preferences.maxFreqPerMethod;

      // Calculate score based on thresholds and preferences
      let score = 100;
      const reasons: string[] = [];

      // Priority bonus (lower priority number = higher bonus)
      const priorityBonus = Math.max(0, 10 - method.preferences.priority);
      score += priorityBonus;
      if (priorityBonus > 0) {
        reasons.push(`Priorità alta del metodo (+${priorityBonus} punti)`);
      }

      // Utilization penalty (prefer less used methods)
      const utilizationPenalty = utilizationRatio * 40;
      score -= utilizationPenalty;
      if (utilizationRatio < 0.5) {
        reasons.push(`Basso utilizzo giornaliero (${(utilizationRatio * 100).toFixed(1)}%)`);
      } else if (utilizationRatio > 0.8) {
        reasons.push(`Utilizzo elevato (${(utilizationRatio * 100).toFixed(1)}%)`);
      }

      // Amount penalty (prefer methods with available capacity)
      const amountPenalty = amountRatio * 30;
      score -= amountPenalty;
      if (amountRatio < 0.5) {
        reasons.push(`Bassa saturazione importo (${(amountRatio * 100).toFixed(1)}%)`);
      } else if (amountRatio > 0.8) {
        reasons.push(`Capacità importo limitata (${(amountRatio * 100).toFixed(1)}%)`);
      }

      // Penalty for exceeding limits
      if (wouldExceedAmount) {
        score -= 50;
        reasons.push(`Supererebbe limite importo giornaliero (-50 punti)`);
      }

      if (wouldExceedFrequency) {
        score -= 30;
        reasons.push(`Supererebbe limite frequenza giornaliera (-30 punti)`);
      }

      // Bonus for perfect balance (methods under 60% utilization)
      if (utilizationRatio < 0.6 && amountRatio < 0.6) {
        score += 15;
        reasons.push(`Bilanciamento ottimale (+15 punti)`);
      }

      // Recency bonus (methods not used recently)
      const lastUsedHours = method.lastUsed ? 
        (Date.now() - new Date(method.lastUsed).getTime()) / (1000 * 60 * 60) : 999;
      
      if (lastUsedHours > 24) {
        score += 10;
        reasons.push(`Non utilizzato di recente (+10 punti)`);
      }

      const recommendation: PaymentRecommendation = {
        methodId: method.id,
        method,
        score: Math.max(0, score),
        reasons,
        utilizationRatio,
        amountRatio,
        isRecommended: false
      };

      if (score > bestScore && !wouldExceedAmount && !wouldExceedFrequency) {
        bestScore = score;
        bestMethod = method;
        bestRecommendation = recommendation;
      }
    }

    if (bestRecommendation) {
      bestRecommendation.isRecommended = true;
      return bestRecommendation;
    }

    // Fallback: return highest priority method that can handle the amount
    const fallbackMethod = activeMethods
      .filter(m => (m.dailyAmount + amount) <= m.preferences.maxAmtPerMethod)
      .sort((a, b) => a.preferences.priority - b.preferences.priority)[0];

    if (fallbackMethod) {
      const stats = await this.getMethodStats(fallbackMethod.id);
      return {
        methodId: fallbackMethod.id,
        method: fallbackMethod,
        score: 50,
        reasons: ['Fallback: metodo con priorità più alta disponibile'],
        utilizationRatio: stats.dailyUsage / fallbackMethod.preferences.maxFreqPerMethod,
        amountRatio: stats.dailyAmount / fallbackMethod.preferences.maxAmtPerMethod,
        isRecommended: true
      };
    }

    throw new Error('No suitable payment method found for the requested amount');
  }

  /**
   * Process a deposit and update statistics
   */
  async processDeposit(methodId: string, amount: number, userId: string = 'anonymous'): Promise<{
    success: boolean;
    methodName: string;
    transactionId: string;
    recommendation?: PaymentRecommendation;
  }> {
    const methods = await this.getPaymentMethods();
    const method = methods.find(m => m.id === methodId);

    if (!method) {
      throw new Error('Payment method not found');
    }

    if (!method.isActive) {
      throw new Error('Payment method is not active');
    }

    // Check if deposit would exceed limits
    const wouldExceedAmount = (method.dailyAmount + amount) > method.preferences.maxAmtPerMethod;
    const wouldExceedFrequency = (method.dailyUsage + 1) > method.preferences.maxFreqPerMethod;

    if (wouldExceedAmount) {
      throw new Error(`Deposit would exceed daily amount limit (€${method.preferences.maxAmtPerMethod})`);
    }

    if (wouldExceedFrequency) {
      throw new Error(`Deposit would exceed daily frequency limit (${method.preferences.maxFreqPerMethod} transactions)`);
    }

    // Get recommendation for tracking
    const recommendation = await this.getRecommendation(amount);

    // Update statistics
    await this.updateMethodStats(methodId, amount);

    // Generate transaction ID
    const transactionId = `tx_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Log analytics event
    await this.logPaymentMethodChosen(userId, methodId, amount, recommendation);

    console.log(`[PAYMENT] Processed deposit: €${amount} via ${method.name} (${transactionId})`);

    return {
      success: true,
      methodName: method.name,
      transactionId,
      recommendation
    };
  }

  /**
   * Log PaymentMethodChosen analytics event
   */
  private async logPaymentMethodChosen(
    userId: string, 
    methodId: string, 
    amount: number, 
    recommendation: PaymentRecommendation
  ): Promise<void> {
    try {
      await trackAnalyticsEvent({
        eventType: 'PaymentMethodChosen',
        userId,
        properties: {
          methodId,
          methodName: recommendation.method.name,
          methodType: recommendation.method.type,
          amount,
          score: recommendation.score,
          utilizationRatio: recommendation.utilizationRatio,
          amountRatio: recommendation.amountRatio,
          isRecommended: recommendation.isRecommended,
          reasons: recommendation.reasons,
          dailyUsage: recommendation.method.dailyUsage,
          dailyAmount: recommendation.method.dailyAmount,
          maxAmtPerMethod: recommendation.method.preferences.maxAmtPerMethod,
          maxFreqPerMethod: recommendation.method.preferences.maxFreqPerMethod,
          priority: recommendation.method.preferences.priority,
          timestamp: new Date().toISOString()
        }
      });
    } catch (error) {
      console.error('[PAYMENT] Error logging analytics event:', error);
    }
  }

  /**
   * Get payment method analytics
   */
  async getAnalytics(): Promise<{
    totalTransactions: number;
    totalAmount: number;
    methodBreakdown: Array<{
      methodId: string;
      methodName: string;
      transactions: number;
      amount: number;
      utilizationRate: number;
    }>;
    dailyTrends: Array<{
      date: string;
      transactions: number;
      amount: number;
    }>;
  }> {
    const methods = await this.getPaymentMethods();
    
    let totalTransactions = 0;
    let totalAmount = 0;
    const methodBreakdown = methods.map(method => {
      totalTransactions += method.dailyUsage;
      totalAmount += method.dailyAmount;
      
      return {
        methodId: method.id,
        methodName: method.name,
        transactions: method.dailyUsage,
        amount: method.dailyAmount,
        utilizationRate: method.dailyUsage / method.preferences.maxFreqPerMethod
      };
    });

    // Mock daily trends for the last 7 days
    const dailyTrends = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      dailyTrends.push({
        date: date.toISOString().split('T')[0],
        transactions: Math.floor(Math.random() * 20) + 5,
        amount: Math.floor(Math.random() * 2000) + 500
      });
    }

    return {
      totalTransactions,
      totalAmount,
      methodBreakdown: methodBreakdown.sort((a, b) => b.amount - a.amount),
      dailyTrends
    };
  }
}

// Create manager instance
const paymentManager = new PaymentMethodManager();

/**
 * Register payment routes
 */
export function registerPaymentRoutes(app: Express): void {
  // Get all payment methods with statistics
  app.get('/api/payment/methods', async (req, res) => {
    try {
      const methods = await paymentManager.getPaymentMethods();
      
      res.json({
        success: true,
        methods
      });
    } catch (error) {
      console.error('[API] Error getting payment methods:', error);
      res.status(500).json({
        error: 'Failed to get payment methods',
        details: error.message
      });
    }
  });

  // Get payment recommendation
  app.post('/api/payment/recommend', async (req, res) => {
    try {
      const { amount } = req.body;
      
      if (!amount || amount <= 0) {
        return res.status(400).json({
          error: 'Valid amount is required'
        });
      }

      const recommendation = await paymentManager.getRecommendation(amount);
      
      res.json({
        success: true,
        recommendation
      });
    } catch (error) {
      console.error('[API] Error getting payment recommendation:', error);
      res.status(500).json({
        error: 'Failed to get payment recommendation',
        details: error.message
      });
    }
  });

  // Process deposit
  app.post('/api/payment/deposit', async (req, res) => {
    try {
      const { methodId, amount } = req.body;
      const userId = req.user?.id || req.headers['x-user-id'] as string || 'anonymous';
      
      if (!methodId || !amount || amount <= 0) {
        return res.status(400).json({
          error: 'Method ID and valid amount are required'
        });
      }

      const result = await paymentManager.processDeposit(methodId, amount, userId);
      
      res.json({
        success: true,
        ...result
      });
    } catch (error) {
      console.error('[API] Error processing deposit:', error);
      res.status(400).json({
        error: 'Failed to process deposit',
        details: error.message
      });
    }
  });

  // Get payment analytics
  app.get('/api/payment/analytics', async (req, res) => {
    try {
      const analytics = await paymentManager.getAnalytics();
      
      res.json({
        success: true,
        data: analytics
      });
    } catch (error) {
      console.error('[API] Error getting payment analytics:', error);
      res.status(500).json({
        error: 'Failed to get payment analytics',
        details: error.message
      });
    }
  });

  // Test threshold scenarios
  app.post('/api/payment/test-thresholds', async (req, res) => {
    try {
      const { scenarios } = req.body;
      
      if (!scenarios || !Array.isArray(scenarios)) {
        return res.status(400).json({
          error: 'Test scenarios array is required'
        });
      }

      const results = [];
      
      for (const scenario of scenarios) {
        const { amount, description } = scenario;
        
        try {
          const recommendation = await paymentManager.getRecommendation(amount);
          results.push({
            scenario: description || `Deposit €${amount}`,
            amount,
            recommendation: {
              methodName: recommendation.method.name,
              score: recommendation.score,
              reasons: recommendation.reasons,
              utilizationRatio: recommendation.utilizationRatio,
              amountRatio: recommendation.amountRatio
            }
          });
        } catch (error) {
          results.push({
            scenario: description || `Deposit €${amount}`,
            amount,
            error: error.message
          });
        }
      }

      res.json({
        success: true,
        results
      });
    } catch (error) {
      console.error('[API] Error testing thresholds:', error);
      res.status(500).json({
        error: 'Failed to test thresholds',
        details: error.message
      });
    }
  });
}

export { PaymentMethodManager, paymentManager };