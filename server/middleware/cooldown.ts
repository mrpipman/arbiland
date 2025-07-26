
import { Request, Response, NextFunction } from 'express';
import { redis } from '../cache';

interface CooldownRequest extends Request {
  user?: { id: string };
}

export class CooldownMiddleware {
  private readonly BASE_DELAY = 5 * 60 * 1000; // 5 minutes
  private readonly JITTER_MIN = -60 * 1000; // -1 minute
  private readonly JITTER_MAX = 5 * 60 * 1000; // +5 minutes

  async handle(req: CooldownRequest, res: Response, next: NextFunction) {
    if (!req.user?.id) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const userId = req.user.id;
    const now = Date.now();
    
    try {
      const lastBatchKey = `lastBatch:${userId}`;
      const lastBatch = await redis.get(lastBatchKey);
      
      if (lastBatch) {
        const lastBatchTime = parseInt(lastBatch);
        const jitter = Math.random() * (this.JITTER_MAX - this.JITTER_MIN) + this.JITTER_MIN;
        const delay = this.BASE_DELAY + jitter;
        const nextAllowedTime = lastBatchTime + delay;
        
        if (now < nextAllowedTime) {
          const retryAfter = Math.ceil((nextAllowedTime - now) / 1000);
          
          // Send analytics event
          await this.sendAnalyticEvent(userId, 'CooldownTriggered', {
            reason: 'batch_frequency_limit',
            effectiveDelay: delay,
            retryAfter,
            jitter
          });
          
          return res.status(429).json({
            error: 'Too many requests',
            retryAfter,
            message: `Please wait ${Math.ceil(retryAfter / 60)} minutes before next batch`
          }).header('Retry-After', retryAfter.toString());
        }
      }
      
      // Update last batch time
      await redis.set(lastBatchKey, now.toString(), 'EX', 24 * 60 * 60); // 24h expiry
      next();
      
    } catch (error) {
      console.error('Cooldown middleware error:', error);
      next(); // Allow request on Redis errors
    }
  }

  private async sendAnalyticEvent(userId: string, event: string, data: any) {
    try {
      // Analytics event logging
      const analyticsKey = `analytics:${userId}:${Date.now()}`;
      await redis.setex(analyticsKey, 86400, JSON.stringify({
        event,
        timestamp: new Date().toISOString(),
        userId,
        data
      }));
    } catch (error) {
      console.error('Analytics event failed:', error);
    }
  }
}

export const cooldownMiddleware = new CooldownMiddleware();
