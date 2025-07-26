import { Request, Response, NextFunction } from 'express';

export interface LossProfileRequest extends Request {
  user?: { id: string };
}

export class LossProfileMiddleware {
  async handle(req: LossProfileRequest, res: Response, next: NextFunction): Promise<void> {
    // Mock loss profile middleware
    next();
  }
}

export const lossProfileMiddleware = new LossProfileMiddleware();