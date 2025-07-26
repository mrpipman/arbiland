
import { Request, Response, NextFunction } from 'express';
import { redis } from '../cache';

interface SupervisionRequest extends Request {
  user?: { id: string };
}

export class SupervisionMiddleware {
  private readonly CHECKPOINT_INTERVAL = 25; // Every 25 bets
  private readonly INACTIVITY_THRESHOLD = 5 * 60 * 1000; // 5 minutes

  async handle(req: SupervisionRequest, res: Response, next: NextFunction) {
    if (!req.user?.id) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const userId = req.user.id;
    
    try {
      const autoBetCount = await this.getAutoBetCount(userId);
      
      // Check if checkpoint is needed
      if (autoBetCount > 0 && autoBetCount % this.CHECKPOINT_INTERVAL === 0) {
        const isConfirmed = await this.checkUserConfirmation(userId);
        
        if (!isConfirmed) {
          // Block the bet and request confirmation
          await this.requestUserConfirmation(userId);
          
          return res.status(202).json({
            requiresConfirmation: true,
            message: 'Please confirm your next bet to continue',
            autoBetCount,
            checkpoint: true
          });
        }
      }
      
      // Check for inactivity
      const lastActivity = await this.getLastActivity(userId);
      const now = Date.now();
      
      if (lastActivity && (now - lastActivity) > this.INACTIVITY_THRESHOLD) {
        await this.sendInactivityPush(userId);
      }
      
      // Update auto bet count and activity
      await this.incrementAutoBetCount(userId);
      await this.updateLastActivity(userId);
      
      next();
      
    } catch (error) {
      console.error('Supervision middleware error:', error);
      next();
    }
  }
  
  private async getAutoBetCount(userId: string): Promise<number> {
    const countKey = `autoBetCount:${userId}`;
    const count = await redis.get(countKey);
    return count ? parseInt(count) : 0;
  }
  
  private async incrementAutoBetCount(userId: string) {
    const countKey = `autoBetCount:${userId}`;
    await redis.incr(countKey);
    await redis.expire(countKey, 86400); // Reset daily
  }
  
  private async checkUserConfirmation(userId: string): Promise<boolean> {
    const confirmKey = `confirmation:${userId}`;
    const confirmed = await redis.get(confirmKey);
    
    if (confirmed === 'true') {
      // Clear confirmation after use
      await redis.del(confirmKey);
      return true;
    }
    
    return false;
  }
  
  private async requestUserConfirmation(userId: string) {
    const requestKey = `confirmationRequest:${userId}`;
    await redis.setex(requestKey, 300, 'pending'); // 5 minute timeout
    
    // Log event
    await this.logEvent(userId, 'ConfirmationRequested', {
      reason: 'checkpoint_reached',
      timestamp: new Date().toISOString()
    });
  }
  
  private async getLastActivity(userId: string): Promise<number | null> {
    const activityKey = `lastActivity:${userId}`;
    const activity = await redis.get(activityKey);
    return activity ? parseInt(activity) : null;
  }
  
  private async updateLastActivity(userId: string) {
    const activityKey = `lastActivity:${userId}`;
    await redis.setex(activityKey, 3600, Date.now().toString()); // 1 hour expiry
  }
  
  private async sendInactivityPush(userId: string) {
    try {
      // Simulate OneSignal push notification
      const pushData = {
        userId,
        title: 'ArbiBoard - Confirmation Required',
        message: 'Confirm your next bet to continue automated trading',
        data: { type: 'bet_confirmation' }
      };
      
      // Log push notification
      await this.logEvent(userId, 'InactivityPushSent', pushData);
      
      // In real implementation, integrate with OneSignal API
      console.log('Push notification sent:', pushData);
      
    } catch (error) {
      console.error('Failed to send push notification:', error);
    }
  }
  
  async confirmUserAction(userId: string): Promise<boolean> {
    const confirmKey = `confirmation:${userId}`;
    await redis.setex(confirmKey, 300, 'true'); // Valid for 5 minutes
    
    await this.logEvent(userId, 'UserConfirmed', {
      timestamp: new Date().toISOString()
    });
    
    return true;
  }
  
  async pauseAutoTrading(userId: string) {
    const pauseKey = `autoPaused:${userId}`;
    await redis.setex(pauseKey, 3600, 'true'); // 1 hour pause
    
    await this.logEvent(userId, 'AutoPaused', {
      reason: 'user_request',
      timestamp: new Date().toISOString()
    });
  }
  
  private async logEvent(userId: string, event: string, data: any) {
    const eventKey = `supervision:${userId}:${Date.now()}`;
    await redis.setex(eventKey, 86400, JSON.stringify({
      event,
      timestamp: new Date().toISOString(),
      data
    }));
  }
}

export const supervisionMiddleware = new SupervisionMiddleware();
