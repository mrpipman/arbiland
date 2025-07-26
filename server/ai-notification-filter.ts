/**
 * AI-Powered Notification Relevance Smart Filter
 * Uses OpenAI to analyze notification content and user preferences for intelligent filtering
 */

import OpenAI from "openai";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY 
});

export interface NotificationContent {
  id: number;
  type: string;
  title: string;
  message: string;
  urgency: 'low' | 'medium' | 'high' | 'urgent';
  metadata?: {
    sport?: string;
    league?: string;
    profitMargin?: number;
    bookmakers?: string[];
    eventTime?: string;
    market?: string;
  };
}

export interface UserPreferences {
  userId: number;
  favoredSports: string[];
  favoredLeagues: string[];
  favoredBookmakers: string[];
  minProfitThreshold: number;
  preferredUrgencyLevels: string[];
  timePreferences: {
    preferredHours: number[]; // 0-23 hour format
    avoidWeekends: boolean;
    timezone: string;
  };
  contentPreferences: {
    keywordsOfInterest: string[];
    keywordsToAvoid: string[];
    maxNotificationsPerHour: number;
  };
  historicalBehavior: {
    openRate: number; // 0-1 percentage of notifications opened
    avgResponseTime: number; // minutes
    mostEngagedSports: string[];
    mostProfitableActions: string[];
  };
}

export interface FilterResult {
  shouldSend: boolean;
  relevanceScore: number; // 0-100
  reasoning: string;
  confidence: number; // 0-1
  suggestedDelay?: number; // minutes to delay if not immediately relevant
  recommendedChannels?: string[]; // channels most suitable for this notification
}

export interface FilterAnalysis {
  contentAnalysis: {
    sentiment: 'positive' | 'neutral' | 'negative';
    urgencyDetected: 'low' | 'medium' | 'high' | 'urgent';
    keyTopics: string[];
    profitPotential: number; // 0-100 score
  };
  userAlignment: {
    sportMatch: number; // 0-100
    timeMatch: number; // 0-100
    behaviorMatch: number; // 0-100
    thresholdMatch: number; // 0-100
  };
  contextualFactors: {
    timeOfDay: string;
    isWeekend: boolean;
    recentNotificationCount: number;
    userEngagementPattern: string;
  };
}

/**
 * AI-powered notification relevance filter service
 */
export class AINotificationFilter {
  private readonly model = "gpt-4o";
  
  /**
   * Analyze notification relevance for a specific user
   */
  async analyzeNotificationRelevance(
    notification: NotificationContent,
    userPreferences: UserPreferences
  ): Promise<FilterResult> {
    try {
      // First, perform basic content analysis
      const contentAnalysis = await this.analyzeContent(notification);
      
      // Then analyze user alignment
      const userAlignment = this.analyzeUserAlignment(notification, userPreferences);
      
      // Get contextual factors
      const contextualFactors = this.getContextualFactors(userPreferences);
      
      // Use AI to make final filtering decision
      const filterDecision = await this.makeAIFilteringDecision(
        notification,
        userPreferences,
        { contentAnalysis, userAlignment, contextualFactors }
      );
      
      return filterDecision;
      
    } catch (error) {
      console.error('[AI-FILTER] Error analyzing notification relevance:', error);
      
      // Fallback to basic filtering if AI fails
      return this.fallbackFilter(notification, userPreferences);
    }
  }

  /**
   * Analyze notification content using OpenAI
   */
  private async analyzeContent(notification: NotificationContent): Promise<FilterAnalysis['contentAnalysis']> {
    const prompt = `Analyze this betting notification for relevance and urgency:

Title: ${notification.title}
Message: ${notification.message}
Type: ${notification.type}
Declared Urgency: ${notification.urgency}
Metadata: ${JSON.stringify(notification.metadata || {})}

Please analyze and respond in JSON format with:
{
  "sentiment": "positive|neutral|negative",
  "urgencyDetected": "low|medium|high|urgent",
  "keyTopics": ["array", "of", "key", "topics"],
  "profitPotential": 0-100
}

Focus on:
- Financial opportunity (profit margins, odds value)
- Time sensitivity (expiration, event timing)
- Market conditions (popular sports, major events)
- Risk factors (unusual patterns, suspicious odds)`;

    const response = await openai.chat.completions.create({
      model: this.model,
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: "json_object" },
      max_tokens: 500
    });

    return JSON.parse(response.choices[0].message.content || '{}');
  }

  /**
   * Analyze how well notification aligns with user preferences
   */
  private analyzeUserAlignment(
    notification: NotificationContent,
    userPreferences: UserPreferences
  ): FilterAnalysis['userAlignment'] {
    const metadata = notification.metadata || {};
    
    // Sport matching
    let sportMatch = 0;
    if (metadata.sport && userPreferences.favoredSports.includes(metadata.sport)) {
      sportMatch = 100;
    } else if (metadata.sport && userPreferences.favoredSports.length > 0) {
      sportMatch = 20; // Some penalty for non-favored sports
    } else {
      sportMatch = 50; // Neutral if no sport specified
    }

    // Time matching
    const now = new Date();
    const userHour = now.getHours(); // Simplified - should use user timezone
    let timeMatch = userPreferences.timePreferences.preferredHours.includes(userHour) ? 100 : 30;
    
    if (userPreferences.timePreferences.avoidWeekends && (now.getDay() === 0 || now.getDay() === 6)) {
      timeMatch = Math.min(timeMatch, 25);
    }

    // Behavior matching based on historical engagement
    let behaviorMatch = 50; // Default
    if (metadata.sport && userPreferences.historicalBehavior.mostEngagedSports.includes(metadata.sport)) {
      behaviorMatch = 90;
    }
    if (userPreferences.historicalBehavior.openRate > 0.7) {
      behaviorMatch += 10; // Boost for highly engaged users
    }

    // Threshold matching
    let thresholdMatch = 50;
    if (metadata.profitMargin) {
      if (metadata.profitMargin >= userPreferences.minProfitThreshold) {
        thresholdMatch = 100;
      } else {
        thresholdMatch = Math.max(0, (metadata.profitMargin / userPreferences.minProfitThreshold) * 100);
      }
    }

    return {
      sportMatch,
      timeMatch,
      behaviorMatch,
      thresholdMatch
    };
  }

  /**
   * Get contextual factors for filtering decision
   */
  private getContextualFactors(userPreferences: UserPreferences): FilterAnalysis['contextualFactors'] {
    const now = new Date();
    
    return {
      timeOfDay: this.getTimeOfDay(now),
      isWeekend: now.getDay() === 0 || now.getDay() === 6,
      recentNotificationCount: 3, // Mock - would be from database
      userEngagementPattern: userPreferences.historicalBehavior.openRate > 0.6 ? 'highly_engaged' : 
                            userPreferences.historicalBehavior.openRate > 0.3 ? 'moderately_engaged' : 'low_engaged'
    };
  }

  /**
   * Use AI to make final filtering decision
   */
  private async makeAIFilteringDecision(
    notification: NotificationContent,
    userPreferences: UserPreferences,
    analysis: FilterAnalysis
  ): Promise<FilterResult> {
    const prompt = `You are an expert notification filter for a sports betting platform. Make a decision about whether to send this notification to the user.

NOTIFICATION:
${JSON.stringify(notification, null, 2)}

USER PREFERENCES:
${JSON.stringify({
  favoredSports: userPreferences.favoredSports,
  minProfitThreshold: userPreferences.minProfitThreshold,
  maxNotificationsPerHour: userPreferences.contentPreferences.maxNotificationsPerHour,
  openRate: userPreferences.historicalBehavior.openRate,
  mostEngagedSports: userPreferences.historicalBehavior.mostEngagedSports
}, null, 2)}

ANALYSIS:
${JSON.stringify(analysis, null, 2)}

Consider:
1. Will this notification provide value to the user?
2. Does it match their interests and behavior patterns?
3. Is the timing appropriate?
4. Would they likely act on this information?
5. Have they received too many notifications recently?

Respond in JSON format:
{
  "shouldSend": true/false,
  "relevanceScore": 0-100,
  "reasoning": "brief explanation",
  "confidence": 0.0-1.0,
  "suggestedDelay": minutes_to_delay_or_null,
  "recommendedChannels": ["email", "push", "sms"] 
}`;

    const response = await openai.chat.completions.create({
      model: this.model,
      messages: [
        {
          role: "system",
          content: "You are an expert notification filter that helps users receive only the most relevant sports betting alerts. Be intelligent but conservative - err on the side of sending fewer, higher-quality notifications."
        },
        { role: 'user', content: prompt }
      ],
      response_format: { type: "json_object" },
      max_tokens: 300
    });

    const decision = JSON.parse(response.choices[0].message.content || '{}');
    
    return {
      shouldSend: decision.shouldSend || false,
      relevanceScore: Math.min(100, Math.max(0, decision.relevanceScore || 0)),
      reasoning: decision.reasoning || 'AI analysis completed',
      confidence: Math.min(1, Math.max(0, decision.confidence || 0.5)),
      suggestedDelay: decision.suggestedDelay || undefined,
      recommendedChannels: decision.recommendedChannels || ['push']
    };
  }

  /**
   * Fallback filter when AI is unavailable
   */
  private fallbackFilter(
    notification: NotificationContent,
    userPreferences: UserPreferences
  ): FilterResult {
    const metadata = notification.metadata || {};
    let score = 50;
    
    // Basic profit threshold check
    if (metadata.profitMargin && metadata.profitMargin >= userPreferences.minProfitThreshold) {
      score += 30;
    }
    
    // Sport preference check
    if (metadata.sport && userPreferences.favoredSports.includes(metadata.sport)) {
      score += 20;
    }
    
    // Urgency check
    if (notification.urgency === 'urgent' || notification.urgency === 'high') {
      score += 10;
    }

    return {
      shouldSend: score >= 60,
      relevanceScore: score,
      reasoning: 'Basic fallback filtering applied (AI unavailable)',
      confidence: 0.6,
      recommendedChannels: ['push', 'email']
    };
  }

  /**
   * Batch analyze multiple notifications for efficiency
   */
  async batchAnalyze(
    notifications: NotificationContent[],
    userPreferences: UserPreferences
  ): Promise<Map<number, FilterResult>> {
    const results = new Map<number, FilterResult>();
    
    // Process in batches to avoid API limits
    const batchSize = 5;
    for (let i = 0; i < notifications.length; i += batchSize) {
      const batch = notifications.slice(i, i + batchSize);
      
      const batchPromises = batch.map(notification =>
        this.analyzeNotificationRelevance(notification, userPreferences)
          .then(result => ({ id: notification.id, result }))
      );
      
      const batchResults = await Promise.all(batchPromises);
      batchResults.forEach(({ id, result }) => {
        results.set(id, result);
      });
      
      // Small delay between batches
      if (i + batchSize < notifications.length) {
        await new Promise(resolve => setTimeout(resolve, 500));
      }
    }
    
    return results;
  }

  /**
   * Learn from user feedback to improve filtering
   */
  async learnFromFeedback(
    notificationId: number,
    userAction: 'opened' | 'dismissed' | 'acted' | 'ignored',
    userPreferences: UserPreferences
  ): Promise<void> {
    // In production, this would update ML models and user preference weights
    console.log(`[AI-FILTER] Learning from user action: ${userAction} on notification ${notificationId}`);
    
    // Update user engagement patterns based on action
    // This would typically involve updating a vector database or ML model
  }

  /**
   * Get time of day category
   */
  private getTimeOfDay(date: Date): string {
    const hour = date.getHours();
    if (hour < 6) return 'early_morning';
    if (hour < 12) return 'morning';
    if (hour < 17) return 'afternoon';
    if (hour < 21) return 'evening';
    return 'night';
  }

  /**
   * Get filter performance metrics
   */
  getFilterMetrics(): {
    totalFiltered: number;
    averageRelevanceScore: number;
    aiSuccessRate: number;
    topFilteringReasons: string[];
  } {
    // Mock metrics - in production, pull from analytics database
    return {
      totalFiltered: 1247,
      averageRelevanceScore: 78.5,
      aiSuccessRate: 0.94,
      topFilteringReasons: [
        'Below profit threshold',
        'Non-preferred sport',
        'Time preferences mismatch',
        'User engagement pattern',
        'Too many recent notifications'
      ]
    };
  }
}

// Singleton instance
export const aiNotificationFilter = new AINotificationFilter();