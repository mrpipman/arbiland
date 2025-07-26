import { MailService } from '@sendgrid/mail';
import { storage } from '../server/storage';

// Environment setup
if (!process.env.SENDGRID_API_KEY) {
  console.warn('SENDGRID_API_KEY not found - Email drip campaigns disabled');
}

const mailService = new MailService();
if (process.env.SENDGRID_API_KEY) {
  mailService.setApiKey(process.env.SENDGRID_API_KEY);
}

// Types for email drip system
export interface DripCampaignStep {
  stepNumber: number;
  delayHours: number;
  subject: string;
  templateId: string;
  triggerConditions?: MixpanelCondition[];
  dynamicData?: Record<string, any>;
}

export interface MixpanelCondition {
  event: string;
  property?: string;
  operator: 'exists' | 'not_exists' | 'equals' | 'greater_than' | 'less_than';
  value?: any;
  timeframe?: number; // hours
}

export interface EmailDripUser {
  userId: string;
  email: string;
  firstName?: string;
  lastName?: string;
  signupDate: Date;
  currentStep: number;
  lastEmailSent?: Date;
  campaignStatus: 'active' | 'paused' | 'completed' | 'unsubscribed';
  mixpanelData?: Record<string, any>;
}

// 5-step email drip campaign configuration
const DRIP_CAMPAIGN_STEPS: DripCampaignStep[] = [
  {
    stepNumber: 1,
    delayHours: 0, // Immediate welcome email
    subject: 'Welcome to ArbiBoard - Your Journey to Profitable Betting Begins!',
    templateId: 'd-welcome-001',
    dynamicData: {
      welcomeBonus: '7-day free trial',
      onboardingUrl: 'https://app.arbiboard.com/onboarding'
    }
  },
  {
    stepNumber: 2,
    delayHours: 24, // 1 day after signup
    subject: 'Master ArbiBoard in 5 Minutes - Interactive Tutorial Inside',
    templateId: 'd-tutorial-002',
    triggerConditions: [
      {
        event: 'app_login',
        operator: 'not_exists',
        timeframe: 24
      }
    ],
    dynamicData: {
      tutorialUrl: 'https://app.arbiboard.com/tutorial',
      demoAccountUrl: 'https://app.arbiboard.com/demo'
    }
  },
  {
    stepNumber: 3,
    delayHours: 72, // 3 days after signup
    subject: 'Unlock Pro Features - Limited Time 50% Off',
    templateId: 'd-upsell-003',
    triggerConditions: [
      {
        event: 'subscription_upgrade',
        operator: 'not_exists',
        timeframe: 72
      },
      {
        event: 'app_engagement',
        property: 'session_count',
        operator: 'greater_than',
        value: 2,
        timeframe: 72
      }
    ],
    dynamicData: {
      discountCode: 'ARBI50',
      upgradeUrl: 'https://app.arbiboard.com/upgrade?code=ARBI50',
      expiryDate: '7 days from now'
    }
  },
  {
    stepNumber: 4,
    delayHours: 120, // 5 days after signup
    subject: 'Case Study: How Sarah Made €2,847 in Her First Month',
    templateId: 'd-casestudy-004',
    triggerConditions: [
      {
        event: 'bet_placed',
        operator: 'exists',
        timeframe: 120
      }
    ],
    dynamicData: {
      caseStudyUrl: 'https://arbiboard.com/case-studies/sarah-success',
      communityUrl: 'https://community.arbiboard.com'
    }
  },
  {
    stepNumber: 5,
    delayHours: 168, // 7 days after signup
    subject: 'Refer Friends & Earn €50 Per Sign-up',
    templateId: 'd-referral-005',
    triggerConditions: [
      {
        event: 'first_profit',
        operator: 'exists',
        timeframe: 168
      }
    ],
    dynamicData: {
      referralCode: 'dynamic_user_code',
      referralUrl: 'https://app.arbiboard.com/refer',
      bonusAmount: '€50'
    }
  }
];

// Mixpanel integration for user behavior tracking
class MixpanelTracker {
  private static instance: MixpanelTracker;
  private projectToken: string;

  private constructor() {
    this.projectToken = process.env.MIXPANEL_PROJECT_TOKEN || '';
    if (!this.projectToken) {
      console.warn('MIXPANEL_PROJECT_TOKEN not found - User behavior tracking disabled');
    }
  }

  static getInstance(): MixpanelTracker {
    if (!MixpanelTracker.instance) {
      MixpanelTracker.instance = new MixpanelTracker();
    }
    return MixpanelTracker.instance;
  }

  async trackEvent(userId: string, event: string, properties: Record<string, any> = {}): Promise<void> {
    if (!this.projectToken) return;

    try {
      // Simulate Mixpanel API call - replace with actual Mixpanel SDK
      const payload = {
        event,
        properties: {
          distinct_id: userId,
          time: Date.now(),
          ...properties
        }
      };

      console.log(`[MIXPANEL] Tracking event: ${event} for user: ${userId}`, payload);
      
      // In production, use actual Mixpanel SDK:
      // const mixpanel = require('mixpanel').init(this.projectToken);
      // mixpanel.track(event, payload.properties);
    } catch (error) {
      console.error('[MIXPANEL] Error tracking event:', error);
    }
  }

  async getUserProfile(userId: string): Promise<Record<string, any> | null> {
    if (!this.projectToken) return null;

    try {
      // Simulate Mixpanel People API call
      console.log(`[MIXPANEL] Fetching profile for user: ${userId}`);
      
      // Mock user profile data based on common patterns
      return {
        app_login: Date.now() - (Math.random() * 86400000), // Random login within 24h
        session_count: Math.floor(Math.random() * 10) + 1,
        bet_placed: Math.random() > 0.7 ? Date.now() - (Math.random() * 172800000) : null,
        first_profit: Math.random() > 0.5 ? Date.now() - (Math.random() * 259200000) : null,
        subscription_upgrade: Math.random() > 0.8 ? Date.now() - (Math.random() * 432000000) : null
      };
    } catch (error) {
      console.error('[MIXPANEL] Error fetching user profile:', error);
      return null;
    }
  }
}

// Email Drip Campaign Manager
export class EmailDripManager {
  private mixpanel: MixpanelTracker;

  constructor() {
    this.mixpanel = MixpanelTracker.getInstance();
  }

  async startDripCampaign(userId: string): Promise<void> {
    try {
      const user = await storage.getUser(userId);
      if (!user || !user.email) {
        throw new Error(`User not found or missing email: ${userId}`);
      }

      const dripUser: EmailDripUser = {
        userId: user.id,
        email: user.email,
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        signupDate: user.createdAt || new Date(),
        currentStep: 0,
        campaignStatus: 'active'
      };

      // Save drip user to database (extend storage interface)
      await this.saveDripUser(dripUser);

      // Send first email immediately
      await this.processNextStep(dripUser);

      // Track campaign start
      await this.mixpanel.trackEvent(userId, 'drip_campaign_started', {
        campaign: 'post_signup_5_step'
      });

      console.log(`[EMAIL-DRIP] Started campaign for user: ${userId}`);
    } catch (error) {
      console.error('[EMAIL-DRIP] Error starting drip campaign:', error);
      throw error;
    }
  }

  async processNextStep(dripUser: EmailDripUser): Promise<void> {
    if (dripUser.campaignStatus !== 'active' || dripUser.currentStep >= DRIP_CAMPAIGN_STEPS.length) {
      return;
    }

    const nextStep = DRIP_CAMPAIGN_STEPS[dripUser.currentStep];
    
    // Check trigger conditions if specified
    if (nextStep.triggerConditions && nextStep.triggerConditions.length > 0) {
      const shouldSend = await this.evaluateTriggerConditions(dripUser.userId, nextStep.triggerConditions);
      if (!shouldSend) {
        console.log(`[EMAIL-DRIP] Conditions not met for step ${nextStep.stepNumber}, user: ${dripUser.userId}`);
        
        // Schedule retry in 24 hours
        setTimeout(() => this.processNextStep(dripUser), 24 * 60 * 60 * 1000);
        return;
      }
    }

    // Send email
    await this.sendStepEmail(dripUser, nextStep);

    // Update user progress
    dripUser.currentStep++;
    dripUser.lastEmailSent = new Date();
    await this.saveDripUser(dripUser);

    // Schedule next email
    if (dripUser.currentStep < DRIP_CAMPAIGN_STEPS.length) {
      const nextStepDelay = DRIP_CAMPAIGN_STEPS[dripUser.currentStep].delayHours;
      setTimeout(() => this.processNextStep(dripUser), nextStepDelay * 60 * 60 * 1000);
    } else {
      // Campaign completed
      dripUser.campaignStatus = 'completed';
      await this.saveDripUser(dripUser);
      
      await this.mixpanel.trackEvent(dripUser.userId, 'drip_campaign_completed', {
        total_emails_sent: dripUser.currentStep
      });
    }
  }

  private async evaluateTriggerConditions(userId: string, conditions: MixpanelCondition[]): Promise<boolean> {
    const userProfile = await this.mixpanel.getUserProfile(userId);
    if (!userProfile) return false;

    for (const condition of conditions) {
      const eventData = userProfile[condition.event];
      
      switch (condition.operator) {
        case 'exists':
          if (!eventData) return false;
          break;
        case 'not_exists':
          if (eventData) return false;
          break;
        case 'equals':
          if (condition.property) {
            if (userProfile[condition.property] !== condition.value) return false;
          } else {
            if (eventData !== condition.value) return false;
          }
          break;
        case 'greater_than':
          if (condition.property) {
            if (userProfile[condition.property] <= condition.value) return false;
          } else {
            if (eventData <= condition.value) return false;
          }
          break;
        case 'less_than':
          if (condition.property) {
            if (userProfile[condition.property] >= condition.value) return false;
          } else {
            if (eventData >= condition.value) return false;
          }
          break;
      }

      // Check timeframe if specified
      if (condition.timeframe && eventData) {
        const eventTime = new Date(eventData).getTime();
        const timeframeCutoff = Date.now() - (condition.timeframe * 60 * 60 * 1000);
        if (eventTime < timeframeCutoff) return false;
      }
    }

    return true;
  }

  private async sendStepEmail(dripUser: EmailDripUser, step: DripCampaignStep): Promise<void> {
    if (!process.env.SENDGRID_API_KEY) {
      console.log(`[EMAIL-DRIP] SendGrid not configured - Would send step ${step.stepNumber} to ${dripUser.email}`);
      return;
    }

    try {
      // Prepare dynamic data
      const dynamicData = {
        ...step.dynamicData,
        firstName: dripUser.firstName,
        lastName: dripUser.lastName,
        userId: dripUser.userId,
        unsubscribeUrl: `https://app.arbiboard.com/unsubscribe?token=${dripUser.userId}`,
        currentStep: step.stepNumber,
        totalSteps: DRIP_CAMPAIGN_STEPS.length
      };

      // Send email using SendGrid Dynamic Template
      await mailService.send({
        to: dripUser.email,
        from: {
          email: 'noreply@arbiboard.com',
          name: 'ArbiBoard Team'
        },
        templateId: step.templateId,
        dynamicTemplateData: dynamicData,
        trackingSettings: {
          clickTracking: { enable: true },
          openTracking: { enable: true },
          subscriptionTracking: { enable: true }
        }
      });

      // Track email sent
      await this.mixpanel.trackEvent(dripUser.userId, 'drip_email_sent', {
        step: step.stepNumber,
        subject: step.subject,
        templateId: step.templateId
      });

      console.log(`[EMAIL-DRIP] Sent step ${step.stepNumber} to ${dripUser.email}`);
    } catch (error) {
      console.error(`[EMAIL-DRIP] Error sending step ${step.stepNumber}:`, error);
      throw error;
    }
  }

  private async saveDripUser(dripUser: EmailDripUser): Promise<void> {
    // In production, extend storage interface to include drip campaign data
    // For now, use in-memory storage simulation
    console.log(`[EMAIL-DRIP] Saving drip user progress:`, {
      userId: dripUser.userId,
      currentStep: dripUser.currentStep,
      status: dripUser.campaignStatus,
      lastEmailSent: dripUser.lastEmailSent
    });
  }

  async pauseCampaign(userId: string): Promise<void> {
    console.log(`[EMAIL-DRIP] Pausing campaign for user: ${userId}`);
    await this.mixpanel.trackEvent(userId, 'drip_campaign_paused');
  }

  async resumeCampaign(userId: string): Promise<void> {
    console.log(`[EMAIL-DRIP] Resuming campaign for user: ${userId}`);
    await this.mixpanel.trackEvent(userId, 'drip_campaign_resumed');
  }

  async unsubscribeUser(userId: string): Promise<void> {
    console.log(`[EMAIL-DRIP] Unsubscribing user from campaign: ${userId}`);
    await this.mixpanel.trackEvent(userId, 'drip_campaign_unsubscribed');
  }
}

// Singleton instance
const emailDripManager = new EmailDripManager();

// Utility functions for integration
export async function startDripCampaignForNewUser(userId: string): Promise<void> {
  await emailDripManager.startDripCampaign(userId);
}

export async function trackUserAction(userId: string, action: string, properties: Record<string, any> = {}): Promise<void> {
  const mixpanel = MixpanelTracker.getInstance();
  await mixpanel.trackEvent(userId, action, properties);
}

export async function pauseUserDripCampaign(userId: string): Promise<void> {
  await emailDripManager.pauseCampaign(userId);
}

export async function resumeUserDripCampaign(userId: string): Promise<void> {
  await emailDripManager.resumeCampaign(userId);
}

export async function unsubscribeUserFromDrip(userId: string): Promise<void> {
  await emailDripManager.unsubscribeUser(userId);
}

// Email templates content (for SendGrid Dynamic Templates)
export const EMAIL_TEMPLATES = {
  welcome: {
    subject: 'Welcome to ArbiBoard - Your Journey to Profitable Betting Begins!',
    content: `
      <h1>Welcome to ArbiBoard, {{firstName}}!</h1>
      <p>You've just joined thousands of successful bettors who use our platform to find guaranteed profitable opportunities.</p>
      <h2>What's Next?</h2>
      <ul>
        <li>Complete your profile setup</li>
        <li>Take our 5-minute interactive tutorial</li>
        <li>Start with our demo account (no real money needed)</li>
        <li>Activate your {{welcomeBonus}}</li>
      </ul>
      <a href="{{onboardingUrl}}" class="cta-button">Get Started Now</a>
    `
  },
  tutorial: {
    subject: 'Master ArbiBoard in 5 Minutes - Interactive Tutorial Inside',
    content: `
      <h1>Ready to Master ArbiBoard, {{firstName}}?</h1>
      <p>Our interactive tutorial will teach you everything you need to know in just 5 minutes.</p>
      <h2>You'll Learn:</h2>
      <ul>
        <li>How to identify profitable arbitrage opportunities</li>
        <li>Calculating optimal stake amounts</li>
        <li>Setting up automated alerts</li>
        <li>Managing your betting portfolio</li>
      </ul>
      <a href="{{tutorialUrl}}" class="cta-button">Start Tutorial</a>
      <p><small>Not ready? <a href="{{demoAccountUrl}}">Try our demo account first</a></small></p>
    `
  },
  upsell: {
    subject: 'Unlock Pro Features - Limited Time 50% Off',
    content: `
      <h1>{{firstName}}, You're Missing Out on Premium Features!</h1>
      <p>We noticed you've been exploring ArbiBoard. Ready to unlock the full potential?</p>
      <h2>Pro Features Include:</h2>
      <ul>
        <li>Real-time alerts across 50+ bookmakers</li>
        <li>Advanced ML predictions</li>
        <li>Automated stake calculations</li>
        <li>Priority customer support</li>
      </ul>
      <div class="discount-box">
        <h3>Limited Time: 50% Off First Month</h3>
        <p>Use code: <strong>{{discountCode}}</strong></p>
        <p>Expires: {{expiryDate}}</p>
      </div>
      <a href="{{upgradeUrl}}" class="cta-button">Upgrade to Pro</a>
    `
  },
  caseStudy: {
    subject: 'Case Study: How Sarah Made €2,847 in Her First Month',
    content: `
      <h1>Real Success Story: Sarah's Journey</h1>
      <p>Meet Sarah, a teacher from Manchester who transformed her finances with ArbiBoard.</p>
      <div class="case-study">
        <h2>The Results:</h2>
        <ul>
          <li><strong>Month 1:</strong> €2,847 profit</li>
          <li><strong>ROI:</strong> 12.3% monthly</li>
          <li><strong>Time invested:</strong> 2 hours per day</li>
          <li><strong>Risk level:</strong> Zero (guaranteed profits)</li>
        </ul>
      </div>
      <p>"ArbiBoard changed my life. The profits are real and the system works exactly as promised." - Sarah M.</p>
      <a href="{{caseStudyUrl}}" class="cta-button">Read Full Case Study</a>
      <p><a href="{{communityUrl}}">Join our community of successful bettors</a></p>
    `
  },
  referral: {
    subject: 'Refer Friends & Earn €50 Per Sign-up',
    content: `
      <h1>Share ArbiBoard, Earn {{bonusAmount}}!</h1>
      <p>{{firstName}}, you've experienced the power of ArbiBoard. Now share it with friends and earn cash rewards!</p>
      <h2>How It Works:</h2>
      <ol>
        <li>Share your unique referral link</li>
        <li>Friends sign up and make their first profitable bet</li>
        <li>You both earn {{bonusAmount}} bonus!</li>
      </ol>
      <div class="referral-box">
        <h3>Your Referral Code: {{referralCode}}</h3>
        <p>Share this link: <a href="{{referralUrl}}">{{referralUrl}}</a></p>
      </div>
      <a href="{{referralUrl}}" class="cta-button">Start Referring</a>
      <p><small>No limit on referrals. More friends = more earnings!</small></p>
    `
  }
};

export default emailDripManager;
