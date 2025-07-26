import { Request, Response, NextFunction } from 'express';

export interface CooldownRequest extends Request {
  user?: { id: string };
}

export class CooldownMiddleware {
  async handle(req: CooldownRequest, res: Response, next: NextFunction): Promise<void> {
    // Mock cooldown middleware
    next();
  }
}

export const cooldownMiddleware = new CooldownMiddleware();