import { Request, Response, NextFunction } from 'express';

export interface DailyLimitRequest extends Request {
  user?: { id: string };
}

export class DailyLimitMiddleware {
  async handle(req: DailyLimitRequest, res: Response, next: NextFunction): Promise<void> {
    // Mock daily limit middleware
    next();
  }
}

export const dailyLimitMiddleware = new DailyLimitMiddleware();