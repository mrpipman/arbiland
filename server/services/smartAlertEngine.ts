import { storage } from '../storage';
import { pushNotificationService } from './pushNotificationService';

interface UserProfile {
  id: string;
  preferences: {
    sports: string[];
    minProfitMargin: number;
    maxStakeAmount: number;
    riskTolerance: 'low' | 'medium' | 'high';
    tradingStyle: 'conservative' | 'balanced' | 'aggressive';
    timePreferences: {
      startHour: number;
      endHour: number;
      timezone: string;
    };
  };
  behavior: {
    avgSessionDuration: number;
    preferredMarkets: string[];
    successRate: number;
    avgProfit: number;
    lastActiveAt: Date;
  };
}

interface ArbitrageOpportunity {
  id: string;
  sport: string;
  event: string;
  market: string;
  profitMargin: number;
  requiredStake: number;
  bookmakers: Array<{
    name: string;
    odds: number;
    stake: number;
  }>;
  confidence: number;
  expiresAt: Date;
  createdAt: Date;
}

export class SmartAlertEngine {
  private alertQueue: Map<string, ArbitrageOpportunity[]> = new Map();
  private userScores: Map<string, number> = new Map();

  /**
   * Analyze opportunity and determine which users should receive alerts
   */
  async analyzeAndAlert(opportunity: ArbitrageOpportunity): Promise<void> {
    try {
      const eligibleUsers = await this.findEligibleUsers(opportunity);
      
      for (const user of eligibleUsers) {
        const alertScore = this.calculateAlertScore(opportunity, user);
        
        if (alertScore >= this.getMinimumAlertThreshold(user)) {
          await this.sendPersonalizedAlert(user, opportunity, alertScore);
        }
      }

      // Store for analysis and learning
      await this.logOpportunityMetrics(opportunity, eligibleUsers.length);
      
    } catch (error) {
      console.error('Error in smart alert analysis:', error);
    }
  }

  /**
   * Find users who might be interested in this opportunity
   */
  private async findEligibleUsers(opportunity: ArbitrageOpportunity): Promise<UserProfile[]> {
    const allUsers = await storage.getAllUserProfiles();
    
    return allUsers.filter(user => {
      // Basic eligibility checks
      if (!this.isUserActive(user)) return false;
      if (!this.matchesSportPreference(user, opportunity.sport)) return false;
      if (!this.meetsProfitThreshold(user, opportunity.profitMargin)) return false;
      if (!this.meetsStakeRequirement(user, opportunity.requiredStake)) return false;
      if (!this.isWithinActiveHours(user)) return false;
      
      return true;
    });
  }

  /**
   * Calculate personalized alert score for user-opportunity combination
   */
  private calculateAlertScore(opportunity: ArbitrageOpportunity, user: UserProfile): number {
    let score = 0;

    // Base score from profit margin
    score += opportunity.profitMargin * 10;

    // Sport preference bonus
    if (user.preferences.sports.includes(opportunity.sport)) {
      score += 20;
    }

    // Market familiarity bonus
    if (user.behavior.preferredMarkets.includes(opportunity.market)) {
      score += 15;
    }

    // Risk tolerance alignment
    const riskMultiplier = this.getRiskMultiplier(user.preferences.riskTolerance, opportunity);
    score *= riskMultiplier;

    // Confidence bonus
    score += opportunity.confidence * 0.3;

    // Time urgency factor
    const timeRemaining = (opportunity.expiresAt.getTime() - Date.now()) / 1000;
    if (timeRemaining < 300) { // Less than 5 minutes
      score += 25;
    } else if (timeRemaining < 900) { // Less than 15 minutes
      score += 10;
    }

    // Success rate bonus
    if (user.behavior.successRate > 0.7) {
      score += 10;
    }

    // Recent activity bonus
    const hoursSinceLastActive = (Date.now() - user.behavior.lastActiveAt.getTime()) / (1000 * 60 * 60);
    if (hoursSinceLastActive < 2) {
      score += 15;
    } else if (hoursSinceLastActive > 24) {
      score -= 10;
    }

    return Math.max(0, score);
  }

  /**
   * Send personalized alert to user
   */
  private async sendPersonalizedAlert(
    user: UserProfile, 
    opportunity: ArbitrageOpportunity, 
    score: number
  ): Promise<void> {
    const urgencyLevel = this.getUrgencyLevel(score);
    const personalizedMessage = this.generatePersonalizedMessage(user, opportunity, urgencyLevel);

    // Determine alert delivery method based on urgency and user preferences
    if (urgencyLevel === 'high' && score > 80) {
      // High-priority: Send push notification immediately
      await pushNotificationService.sendArbitrageAlert(user.id, {
        sport: opportunity.sport,
        event: opportunity.event,
        profit: opportunity.profitMargin,
        bookmakers: opportunity.bookmakers.map(b => b.name),
        expiresIn: Math.floor((opportunity.expiresAt.getTime() - Date.now()) / 1000)
      });

      // Also send via WebSocket for immediate UI updates
      await this.sendWebSocketAlert(user.id, opportunity, urgencyLevel);

    } else if (urgencyLevel === 'medium' && score > 50) {
      // Medium priority: Queue for smart delivery
      await this.queueSmartAlert(user.id, opportunity, personalizedMessage);

    } else {
      // Low priority: Add to in-app notifications only
      await storage.saveInAppNotification(user.id, {
        type: 'arbitrage',
        title: `New ${opportunity.sport} Opportunity`,
        body: `${opportunity.profitMargin.toFixed(1)}% profit on ${opportunity.event}`,
        data: { opportunityId: opportunity.id, score },
        createdAt: new Date()
      });
    }

    // Update user engagement metrics
    await this.updateUserEngagement(user.id, opportunity, score);
  }

  /**
   * Generate personalized message based on user profile
   */
  private generatePersonalizedMessage(
    user: UserProfile, 
    opportunity: ArbitrageOpportunity, 
    urgency: string
  ): string {
    const templates = {
      conservative: "Solid {profit}% arbitrage opportunity in {sport}. Low risk, steady returns.",
      balanced: "Great {profit}% profit potential in {sport}! {confidence}% confidence rating.",
      aggressive: "🚀 High-impact {profit}% opportunity! Quick action needed for {sport}."
    };

    const template = templates[user.preferences.tradingStyle] || templates.balanced;
    
    return template
      .replace('{profit}', opportunity.profitMargin.toFixed(1))
      .replace('{sport}', opportunity.sport)
      .replace('{confidence}', opportunity.confidence.toFixed(0));
  }

  /**
   * Queue alert for smart delivery timing
   */
  private async queueSmartAlert(
    userId: string, 
    opportunity: ArbitrageOpportunity, 
    message: string
  ): Promise<void> {
    if (!this.alertQueue.has(userId)) {
      this.alertQueue.set(userId, []);
    }
    
    this.alertQueue.get(userId)!.push(opportunity);
    
    // Process queue after optimal delay
    setTimeout(() => {
      this.processAlertQueue(userId);
    }, this.calculateOptimalDelay(userId));
  }

  /**
   * Send WebSocket alert for real-time UI updates
   */
  private async sendWebSocketAlert(
    userId: string, 
    opportunity: ArbitrageOpportunity, 
    urgency: string
  ): Promise<void> {
    // This would integrate with the existing WebSocket server
    const alertData = {
      type: 'arbitrage_alert',
      urgency,
      opportunity: {
        id: opportunity.id,
        sport: opportunity.sport,
        event: opportunity.event,
        profit: opportunity.profitMargin,
        confidence: opportunity.confidence,
        expiresIn: Math.floor((opportunity.expiresAt.getTime() - Date.now()) / 1000)
      },
      timestamp: new Date().toISOString()
    };

    // Send via existing WebSocket infrastructure
    // This would be handled by the WebSocket server
    console.log(`WebSocket alert sent to user ${userId}:`, alertData);
  }

  /**
   * Process queued alerts for optimal delivery
   */
  private async processAlertQueue(userId: string): Promise<void> {
    const userQueue = this.alertQueue.get(userId);
    if (!userQueue || userQueue.length === 0) return;

    // Sort by score and send top opportunities
    const sortedOpportunities = userQueue
      .filter(opp => opp.expiresAt > new Date()) // Still valid
      .sort((a, b) => b.profitMargin - a.profitMargin)
      .slice(0, 3); // Max 3 alerts at once

    for (const opportunity of sortedOpportunities) {
      await pushNotificationService.sendArbitrageAlert(userId, {
        sport: opportunity.sport,
        event: opportunity.event,
        profit: opportunity.profitMargin,
        bookmakers: opportunity.bookmakers.map(b => b.name),
        expiresIn: Math.floor((opportunity.expiresAt.getTime() - Date.now()) / 1000)
      });
    }

    // Clear processed queue
    this.alertQueue.set(userId, []);
  }

  /**
   * Machine Learning: Update user engagement based on alert response
   */
  private async updateUserEngagement(
    userId: string, 
    opportunity: ArbitrageOpportunity, 
    alertScore: number
  ): Promise<void> {
    // This would track:
    // - Did user click the alert?
    // - Did user execute the trade?
    // - How quickly did they respond?
    // - What was the outcome?
    
    // Update user profile for better future predictions
    await storage.updateUserAlertMetrics(userId, {
      lastAlertScore: alertScore,
      lastOpportunityType: opportunity.sport,
      lastAlertTime: new Date()
    });
  }

  // Helper methods
  private isUserActive(user: UserProfile): boolean {
    const hoursSinceLastActive = (Date.now() - user.behavior.lastActiveAt.getTime()) / (1000 * 60 * 60);
    return hoursSinceLastActive < 48; // Active within last 48 hours
  }

  private matchesSportPreference(user: UserProfile, sport: string): boolean {
    return user.preferences.sports.length === 0 || user.preferences.sports.includes(sport);
  }

  private meetsProfitThreshold(user: UserProfile, profit: number): boolean {
    return profit >= user.preferences.minProfitMargin;
  }

  private meetsStakeRequirement(user: UserProfile, requiredStake: number): boolean {
    return requiredStake <= user.preferences.maxStakeAmount;
  }

  private isWithinActiveHours(user: UserProfile): boolean {
    const now = new Date();
    const currentHour = now.getHours();
    const { startHour, endHour } = user.preferences.timePreferences;
    
    if (startHour <= endHour) {
      return currentHour >= startHour && currentHour <= endHour;
    } else {
      // Overnight period (e.g., 22:00 to 06:00)
      return currentHour >= startHour || currentHour <= endHour;
    }
  }

  private getRiskMultiplier(riskTolerance: string, opportunity: ArbitrageOpportunity): number {
    const riskMultipliers = {
      low: opportunity.confidence > 85 ? 1.2 : 0.8,
      medium: opportunity.confidence > 70 ? 1.1 : 0.9,
      high: opportunity.confidence > 60 ? 1.0 : 0.95
    };
    
    return riskMultipliers[riskTolerance as keyof typeof riskMultipliers] || 1.0;
  }

  private getMinimumAlertThreshold(user: UserProfile): number {
    const thresholds = {
      conservative: 70,
      balanced: 50,
      aggressive: 30
    };
    
    return thresholds[user.preferences.tradingStyle] || 50;
  }

  private getUrgencyLevel(score: number): 'low' | 'medium' | 'high' {
    if (score >= 80) return 'high';
    if (score >= 50) return 'medium';
    return 'low';
  }

  private calculateOptimalDelay(userId: string): number {
    // Smart delay based on user's historical response patterns
    // Default to 2-5 minutes for medium priority alerts
    return Math.floor(Math.random() * 180000) + 120000; // 2-5 minutes
  }

  private async logOpportunityMetrics(
    opportunity: ArbitrageOpportunity, 
    eligibleUsersCount: number
  ): Promise<void> {
    await storage.logAlertMetrics({
      opportunityId: opportunity.id,
      sport: opportunity.sport,
      profitMargin: opportunity.profitMargin,
      confidence: opportunity.confidence,
      eligibleUsersCount,
      timestamp: new Date()
    });
  }
}

export const smartAlertEngine = new SmartAlertEngine();