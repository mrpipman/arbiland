import { Request, Response, NextFunction } from 'express';
import { CacheManager } from '../cache';

export interface CooldownRequest extends Request {
  user?: { id: string };
}

export class CooldownMiddleware {
  private baseCooldown = 5 * 60 * 1000; // 5 minutes
  private maxJitter = 5 * 60 * 1000; // 5 minutes
  private minJitter = -1 * 60 * 1000; // -1 minute

  async handle(req: CooldownRequest, res: Response, next: NextFunction): Promise<void> {
    if (!req.user?.id) {
      return next();
    }

    const userId = req.user.id;
    const lastBatchKey = `lastBatch:${userId}`;
    
    try {
      const lastBatchTime = await CacheManager.get(lastBatchKey) as string;
      
      if (lastBatchTime) {
        const lastBatch = new Date(lastBatchTime);
        const jitter = Math.random() * (this.maxJitter - this.minJitter) + this.minJitter;
        const totalDelay = this.baseCooldown + jitter;
        const cooldownUntil = new Date(lastBatch.getTime() + totalDelay);
        const now = new Date();

        if (now < cooldownUntil) {
          const retryAfterSeconds = Math.ceil((cooldownUntil.getTime() - now.getTime()) / 1000);
          
          // Emit analytics event
          await this.emitCooldownEvent(userId, 'COOLDOWN_ACTIVE', totalDelay);
          
          res.status(429).json({
            error: 'Too many requests',
            message: `Cooldown active. Please wait ${retryAfterSeconds} seconds.`,
            retryAfter: retryAfterSeconds,
            cooldownUntil: cooldownUntil.toISOString()
          });
          return;
        }
      }

      // Set new batch time before processing
      await CacheManager.set(lastBatchKey, new Date().toISOString(), 24 * 60 * 60); // 24 hours
      
      // Emit analytics event for cooldown triggered
      const jitter = Math.random() * (this.maxJitter - this.minJitter) + this.minJitter;
      const nextDelay = this.baseCooldown + jitter;
      await this.emitCooldownEvent(userId, 'COOLDOWN_SET', nextDelay);
      
      next();
    } catch (error) {
      console.error('Cooldown middleware error:', error);
      // Continue on error to not block requests
      next();
    }
  }

  private async emitCooldownEvent(userId: string, reason: string, delay: number): Promise<void> {
    const event = {
      event: 'CooldownTriggered',
      userId,
      reason,
      delay,
      delayMinutes: Math.round(delay / 60000 * 10) / 10, // Round to 1 decimal
      timestamp: new Date().toISOString()
    };

    console.log('[ANALYTICS_EVENT]', JSON.stringify(event));
    
    // Store in cache for analytics
    const analyticsKey = `analytics:cooldown:${userId}:${Date.now()}`;
    await CacheManager.set(analyticsKey, event, 7 * 24 * 60 * 60); // 7 days
  }

  // Method to get cooldown status for a user
  async getCooldownStatus(userId: string): Promise<{
    isActive: boolean;
    cooldownUntil?: Date;
    remainingSeconds?: number;
  }> {
    const lastBatchKey = `lastBatch:${userId}`;
    const lastBatchTime = await CacheManager.get(lastBatchKey) as string;
    
    if (!lastBatchTime) {
      return { isActive: false };
    }

    const lastBatch = new Date(lastBatchTime);
    const jitter = Math.random() * (this.maxJitter - this.minJitter) + this.minJitter;
    const totalDelay = this.baseCooldown + jitter;
    const cooldownUntil = new Date(lastBatch.getTime() + totalDelay);
    const now = new Date();

    if (now < cooldownUntil) {
      const remainingSeconds = Math.ceil((cooldownUntil.getTime() - now.getTime()) / 1000);
      return {
        isActive: true,
        cooldownUntil,
        remainingSeconds
      };
    }

    return { isActive: false };
  }
}

export const cooldownMiddleware = new CooldownMiddleware();