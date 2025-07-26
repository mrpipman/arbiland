import cron from 'node-cron';
import OpenAI from 'openai';

// Define interfaces for GitHub Projects v2 API
interface GitHubProject {
  id: string;
  title: string;
  description: string;
  items: ProjectItem[];
}

interface ProjectItem {
  id: string;
  title: string;
  body: string;
  status: 'Todo' | 'In Progress' | 'Done' | 'Backlog';
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  labels: string[];
  estimatedPoints: number;
  aiGenerated: boolean;
  feasibilityScore: number;
  impactScore: number;
  innovationScore: number;
  createdAt: Date;
}

interface FeatureSuggestion {
  title: string;
  description: string;
  category: string;
  priority: string;
  estimatedComplexity: 'Low' | 'Medium' | 'High';
  businessValue: number;
  technicalFeasibility: number;
  userImpact: number;
  dependencies: string[];
  acceptanceCriteria: string[];
  implementation_notes: string;
}

class AIInnovationEngine {
  private openai: OpenAI;
  private projectId: string;
  private githubToken: string;
  private repository: string;
  private backlogItems: Map<string, ProjectItem> = new Map();
  
  constructor() {
    if (!process.env.OPENAI_API_KEY) {
      console.warn('[AI-INNOVATION] OpenAI API key not provided - Innovation engine disabled');
      return;
    }

    if (!process.env.GITHUB_TOKEN || !process.env.GITHUB_REPOSITORY) {
      console.warn('[AI-INNOVATION] GitHub credentials not provided - Using local backlog');
    }

    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    this.projectId = process.env.GITHUB_PROJECT_ID || 'local';
    this.githubToken = process.env.GITHUB_TOKEN || '';
    this.repository = process.env.GITHUB_REPOSITORY || 'taskflow/betting-platform';

    this.initializeInnovationSchedule();
    this.initializeMockBacklog();
    console.log('[AI-INNOVATION] Innovation Engine initialized');
  }

  private initializeInnovationSchedule(): void {
    // Weekly feature suggestion generation (Sundays at 10 AM)
    cron.schedule('0 10 * * 0', async () => {
      await this.generateWeeklyInnovations();
    });

    // Daily backlog optimization (Every day at 9 AM)
    cron.schedule('0 9 * * *', async () => {
      await this.optimizeBacklog();
    });

    // Monthly innovation report (1st of each month at 8 AM)
    cron.schedule('0 8 1 * *', async () => {
      await this.generateInnovationReport();
    });

    console.log('[AI-INNOVATION] Scheduled: Weekly suggestions (Sun 10AM), Daily optimization (9AM), Monthly reports (1st 8AM)');
  }

  private initializeMockBacklog(): void {
    const mockItems: ProjectItem[] = [
      {
        id: 'item_001',
        title: 'AI-Powered Odds Anomaly Detection',
        body: 'Implement machine learning system to detect unusual odds movements that might indicate arbitrage opportunities or market manipulation',
        status: 'Backlog',
        priority: 'High',
        labels: ['ai', 'analytics', 'enhancement'],
        estimatedPoints: 8,
        aiGenerated: true,
        feasibilityScore: 0.7,
        impactScore: 0.9,
        innovationScore: 0.8,
        createdAt: new Date('2025-01-20')
      },
      {
        id: 'item_002', 
        title: 'Social Betting Leaderboards',
        body: 'Create social features allowing users to follow successful bettors, share strategies, and compete in monthly challenges',
        status: 'Todo',
        priority: 'Medium',
        labels: ['social', 'gamification', 'feature'],
        estimatedPoints: 5,
        aiGenerated: true,
        feasibilityScore: 0.9,
        impactScore: 0.7,
        innovationScore: 0.6,
        createdAt: new Date('2025-01-19')
      },
      {
        id: 'item_003',
        title: 'Blockchain-Based Transparent Betting',
        body: 'Integrate smart contracts for transparent, verifiable betting with immutable records and automated payouts',
        status: 'Backlog',
        priority: 'Low',
        labels: ['blockchain', 'innovation', 'future'],
        estimatedPoints: 13,
        aiGenerated: true,
        feasibilityScore: 0.4,
        impactScore: 0.8,
        innovationScore: 0.95,
        createdAt: new Date('2025-01-18')
      }
    ];

    mockItems.forEach(item => this.backlogItems.set(item.id, item));
  }

  async generateWeeklyInnovations(): Promise<void> {
    console.log('[AI-INNOVATION] Generating weekly feature suggestions...');
    
    try {
      const currentBacklog = this.getBacklogSummary();
      const marketTrends = await this.analyzeMarketTrends();
      const userFeedback = await this.analyzePlatformUsage();

      const prompt = this.buildInnovationPrompt(currentBacklog, marketTrends, userFeedback);
      
      const response = await this.openai.chat.completions.create({
        model: "gpt-4o", // Use the newest OpenAI model
        messages: [
          {
            role: "system",
            content: `You are an innovative product manager for a sports betting platform. Generate 5 creative, feasible feature suggestions based on current trends and user needs. Focus on differentiation, user value, and technical feasibility.`
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
        temperature: 0.8 // Higher creativity
      });

      const suggestions = JSON.parse(response.choices[0].message.content);
      
      for (const suggestion of suggestions.features) {
        await this.addFeatureToBacklog(suggestion);
      }

      console.log(`[AI-INNOVATION] Generated ${suggestions.features.length} new feature suggestions`);
      
    } catch (error) {
      console.error('[AI-INNOVATION] Weekly generation failed:', error);
    }
  }

  private buildInnovationPrompt(backlog: string, trends: string, usage: string): string {
    return `
    Based on the following context, suggest 5 innovative features for a sports betting platform:

    CURRENT BACKLOG:
    ${backlog}

    MARKET TRENDS:
    ${trends}

    PLATFORM USAGE INSIGHTS:
    ${usage}

    Please generate suggestions in this JSON format:
    {
      "features": [
        {
          "title": "Feature Name",
          "description": "Detailed description explaining the feature and its benefits",
          "category": "ui/ux|analytics|social|ai|blockchain|mobile|integration",
          "priority": "Low|Medium|High|Critical",
          "estimatedComplexity": "Low|Medium|High",
          "businessValue": 1-10,
          "technicalFeasibility": 1-10,
          "userImpact": 1-10,
          "dependencies": ["list", "of", "dependencies"],
          "acceptanceCriteria": ["criterion 1", "criterion 2", "criterion 3"],
          "implementation_notes": "Technical implementation guidance"
        }
      ]
    }

    Focus on features that:
    1. Differentiate from competitors
    2. Leverage emerging technologies
    3. Address real user pain points
    4. Have measurable business impact
    5. Are technically achievable within 3 months
    `;
  }

  private getBacklogSummary(): string {
    const items = Array.from(this.backlogItems.values());
    
    return `
    Current backlog has ${items.length} items:
    - ${items.filter(i => i.priority === 'High').length} high priority
    - ${items.filter(i => i.priority === 'Medium').length} medium priority  
    - ${items.filter(i => i.priority === 'Low').length} low priority
    
    Categories covered: ${[...new Set(items.flatMap(i => i.labels))].join(', ')}
    
    Recent AI-generated items:
    ${items.filter(i => i.aiGenerated).slice(0, 3).map(i => `- ${i.title}`).join('\n')}
    `;
  }

  private async analyzeMarketTrends(): Promise<string> {
    // In real implementation, this would fetch from news APIs, trend analysis services
    return `
    Current Sports Betting Trends (2025):
    - Micro-betting and in-play markets growing 40% YoY
    - AI-powered live odds adjustment becoming standard
    - Social betting features increase user retention by 25%
    - Mobile-first users now represent 80% of the market
    - Cryptocurrency adoption in betting up 150% this year
    - Voice betting interfaces gaining traction
    - Augmented reality sports viewing integrated with betting
    - ESports betting expanding to new demographics
    `;
  }

  private async analyzePlatformUsage(): Promise<string> {
    // This would analyze actual usage data from the platform
    return `
    Platform Usage Insights:
    - Most active feature: SureBet scanner (65% daily usage)
    - Highest drop-off: Bet placement flow (35% abandonment)
    - User requests: Better mobile experience, faster notifications
    - Support tickets: 40% related to payment processing
    - Feature requests: Portfolio tracking, automated betting, social features
    - User demographics: 70% mobile, 60% under 35, 45% prefer crypto payments
    `;
  }

  private async addFeatureToBacklog(suggestion: FeatureSuggestion): Promise<void> {
    const itemId = this.generateId();
    
    const item: ProjectItem = {
      id: itemId,
      title: suggestion.title,
      body: this.formatFeatureDescription(suggestion),
      status: 'Backlog',
      priority: suggestion.priority as any,
      labels: [suggestion.category, 'ai-generated', 'innovation'],
      estimatedPoints: this.complexityToPoints(suggestion.estimatedComplexity),
      aiGenerated: true,
      feasibilityScore: suggestion.technicalFeasibility / 10,
      impactScore: suggestion.userImpact / 10,
      innovationScore: this.calculateInnovationScore(suggestion),
      createdAt: new Date()
    };

    this.backlogItems.set(itemId, item);

    // If GitHub integration available, sync to GitHub Projects
    if (this.githubToken) {
      await this.syncToGitHubProjects(item);
    }

    console.log(`[AI-INNOVATION] Added feature to backlog: ${suggestion.title}`);
  }

  private formatFeatureDescription(suggestion: FeatureSuggestion): string {
    return `
## Description
${suggestion.description}

## Business Value
Score: ${suggestion.businessValue}/10

## Technical Feasibility  
Score: ${suggestion.technicalFeasibility}/10

## User Impact
Score: ${suggestion.userImpact}/10

## Dependencies
${suggestion.dependencies.map(dep => `- ${dep}`).join('\n')}

## Acceptance Criteria
${suggestion.acceptanceCriteria.map(criteria => `- [ ] ${criteria}`).join('\n')}

## Implementation Notes
${suggestion.implementation_notes}

---
*Generated by AI Innovation Engine on ${new Date().toISOString()}*
    `.trim();
  }

  private complexityToPoints(complexity: string): number {
    const mapping = { 'Low': 3, 'Medium': 5, 'High': 8 };
    return mapping[complexity] || 5;
  }

  private calculateInnovationScore(suggestion: FeatureSuggestion): number {
    // Calculate innovation score based on multiple factors
    const categoryInnovation = {
      'ai': 0.9,
      'blockchain': 0.95,
      'social': 0.6,
      'analytics': 0.7,
      'mobile': 0.5,
      'integration': 0.6,
      'ui/ux': 0.4
    };

    const baseScore = categoryInnovation[suggestion.category] || 0.5;
    const businessMultiplier = suggestion.businessValue / 10;
    const uniquenessBonus = suggestion.title.includes('AI') || suggestion.title.includes('Blockchain') ? 0.1 : 0;

    return Math.min(1, baseScore * businessMultiplier + uniquenessBonus);
  }

  async optimizeBacklog(): Promise<void> {
    console.log('[AI-INNOVATION] Optimizing backlog priorities...');
    
    const items = Array.from(this.backlogItems.values());
    
    // Calculate priority scores using AI
    for (const item of items) {
      const optimizedPriority = await this.calculateOptimizedPriority(item);
      if (optimizedPriority !== item.priority) {
        item.priority = optimizedPriority;
        this.backlogItems.set(item.id, item);
        console.log(`[AI-INNOVATION] Updated priority for "${item.title}" to ${optimizedPriority}`);
      }
    }

    // Remove low-value items that have been in backlog too long
    await this.pruneStaleItems();
  }

  private async calculateOptimizedPriority(item: ProjectItem): Promise<ProjectItem['priority']> {
    // Weighted scoring algorithm
    const impactWeight = 0.4;
    const feasibilityWeight = 0.3;
    const innovationWeight = 0.2;
    const timeWeight = 0.1;

    const ageInDays = (Date.now() - item.createdAt.getTime()) / (1000 * 60 * 60 * 24);
    const timeScore = Math.max(0, 1 - (ageInDays / 30)); // Decay over 30 days

    const totalScore = 
      (item.impactScore * impactWeight) +
      (item.feasibilityScore * feasibilityWeight) +
      (item.innovationScore * innovationWeight) +
      (timeScore * timeWeight);

    if (totalScore >= 0.8) return 'Critical';
    if (totalScore >= 0.6) return 'High';
    if (totalScore >= 0.4) return 'Medium';
    return 'Low';
  }

  private async pruneStaleItems(): Promise<void> {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - 60); // 60 days old

    const itemsToRemove: string[] = [];

    this.backlogItems.forEach((item, id) => {
      if (item.createdAt < cutoffDate && 
          item.priority === 'Low' && 
          item.feasibilityScore < 0.3) {
        itemsToRemove.push(id);
      }
    });

    itemsToRemove.forEach(id => {
      const item = this.backlogItems.get(id);
      this.backlogItems.delete(id);
      console.log(`[AI-INNOVATION] Pruned stale item: ${item?.title}`);
    });
  }

  async generateInnovationReport(): Promise<void> {
    console.log('[AI-INNOVATION] Generating monthly innovation report...');
    
    const items = Array.from(this.backlogItems.values());
    const aiGeneratedItems = items.filter(i => i.aiGenerated);
    const thisMonth = new Date();
    thisMonth.setDate(1);
    
    const monthlyItems = aiGeneratedItems.filter(i => i.createdAt >= thisMonth);
    
    const report = {
      period: thisMonth.toISOString().slice(0, 7),
      summary: {
        total_backlog_items: items.length,
        ai_generated_items: aiGeneratedItems.length,
        new_this_month: monthlyItems.length,
        avg_innovation_score: this.calculateAverageScore(aiGeneratedItems, 'innovationScore'),
        avg_feasibility_score: this.calculateAverageScore(aiGeneratedItems, 'feasibilityScore'),
        avg_impact_score: this.calculateAverageScore(aiGeneratedItems, 'impactScore')
      },
      top_innovations: aiGeneratedItems
        .sort((a, b) => b.innovationScore - a.innovationScore)
        .slice(0, 5)
        .map(i => ({
          title: i.title,
          innovation_score: i.innovationScore,
          feasibility_score: i.feasibilityScore,
          priority: i.priority
        })),
      category_breakdown: this.getCategoryBreakdown(aiGeneratedItems),
      recommendations: this.generateRecommendations(aiGeneratedItems)
    };

    // Save report
    const reportPath = `analytics/reports/innovation_report_${report.period}.json`;
    console.log(`[AI-INNOVATION] Report generated: ${reportPath}`);
    
    // In real implementation, save to file system or send via email/slack
    if (process.env.SLACK_WEBHOOK_URL) {
      await this.sendReportToSlack(report);
    }
  }

  private calculateAverageScore(items: ProjectItem[], scoreField: keyof ProjectItem): number {
    if (items.length === 0) return 0;
    const sum = items.reduce((acc, item) => acc + (item[scoreField] as number), 0);
    return sum / items.length;
  }

  private getCategoryBreakdown(items: ProjectItem[]): Record<string, number> {
    const breakdown: Record<string, number> = {};
    items.forEach(item => {
      item.labels.forEach(label => {
        if (label !== 'ai-generated' && label !== 'innovation') {
          breakdown[label] = (breakdown[label] || 0) + 1;
        }
      });
    });
    return breakdown;
  }

  private generateRecommendations(items: ProjectItem[]): string[] {
    const recommendations: string[] = [];
    
    const highImpactItems = items.filter(i => i.impactScore > 0.8);
    if (highImpactItems.length > 0) {
      recommendations.push(`Prioritize ${highImpactItems.length} high-impact features for immediate development`);
    }

    const lowFeasibilityItems = items.filter(i => i.feasibilityScore < 0.4);
    if (lowFeasibilityItems.length > 3) {
      recommendations.push(`Review ${lowFeasibilityItems.length} low-feasibility items for scope reduction or removal`);
    }

    const innovativeItems = items.filter(i => i.innovationScore > 0.8);
    if (innovativeItems.length > 0) {
      recommendations.push(`Consider fast-tracking ${innovativeItems.length} highly innovative features for competitive advantage`);
    }

    return recommendations;
  }

  private async sendReportToSlack(report: any): Promise<void> {
    try {
      await fetch(process.env.SLACK_WEBHOOK_URL!, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: `📊 Monthly Innovation Report - ${report.period}`,
          blocks: [
            {
              type: "section",
              text: {
                type: "mrkdwn",
                text: `*Monthly Innovation Report - ${report.period}*\n\n` +
                      `📈 *Summary:*\n` +
                      `• Total backlog items: ${report.summary.total_backlog_items}\n` +
                      `• AI-generated items: ${report.summary.ai_generated_items}\n` +
                      `• New this month: ${report.summary.new_this_month}\n` +
                      `• Avg innovation score: ${report.summary.avg_innovation_score.toFixed(2)}\n\n` +
                      `🏆 *Top Innovation:* ${report.top_innovations[0]?.title}\n\n` +
                      `💡 *Recommendations:*\n${report.recommendations.map(r => `• ${r}`).join('\n')}`
              }
            }
          ]
        })
      });
    } catch (error) {
      console.error('[AI-INNOVATION] Failed to send Slack report:', error);
    }
  }

  private async syncToGitHubProjects(item: ProjectItem): Promise<void> {
    // GitHub Projects v2 API integration
    try {
      const mutation = `
        mutation {
          addProjectV2ItemByContentId(input: {
            projectId: "${this.projectId}"
            contentId: "${item.id}"
          }) {
            item {
              id
            }
          }
        }
      `;

      // In real implementation, this would make actual GitHub API calls
      console.log(`[AI-INNOVATION] Would sync to GitHub Projects: ${item.title}`);
      
    } catch (error) {
      console.error('[AI-INNOVATION] GitHub sync failed:', error);
    }
  }

  // Manual trigger methods
  async triggerManualInnovation(): Promise<ProjectItem[]> {
    await this.generateWeeklyInnovations();
    return Array.from(this.backlogItems.values()).filter(i => i.aiGenerated);
  }

  async getBacklogItems(): Promise<ProjectItem[]> {
    return Array.from(this.backlogItems.values()).sort((a, b) => {
      const priorityOrder = { 'Critical': 4, 'High': 3, 'Medium': 2, 'Low': 1 };
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    });
  }

  async getInnovationMetrics(): Promise<any> {
    const items = Array.from(this.backlogItems.values());
    const aiItems = items.filter(i => i.aiGenerated);
    
    return {
      total_items: items.length,
      ai_generated: aiItems.length,
      innovation_percentage: (aiItems.length / items.length) * 100,
      avg_scores: {
        innovation: this.calculateAverageScore(aiItems, 'innovationScore'),
        feasibility: this.calculateAverageScore(aiItems, 'feasibilityScore'),
        impact: this.calculateAverageScore(aiItems, 'impactScore')
      },
      category_distribution: this.getCategoryBreakdown(aiItems),
      priority_distribution: {
        critical: aiItems.filter(i => i.priority === 'Critical').length,
        high: aiItems.filter(i => i.priority === 'High').length,
        medium: aiItems.filter(i => i.priority === 'Medium').length,
        low: aiItems.filter(i => i.priority === 'Low').length
      }
    };
  }

  private generateId(): string {
    return `item_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
  }
}

export const aiInnovationEngine = new AIInnovationEngine();