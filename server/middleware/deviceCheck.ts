import { Request, Response, NextFunction } from 'express';

export interface DeviceCheckRequest extends Request {
  user?: { id: string };
}

export class DeviceCheckMiddleware {
  async handle(req: DeviceCheckRequest, res: Response, next: NextFunction): Promise<void> {
    // Mock device check middleware
    next();
  }

  async verifyDeviceOTP(userId: string, otp: string, deviceFingerprint: string): Promise<boolean> {
    // Mock OTP verification
    return otp === '123456'; // Simple mock verification
  }
}

export const deviceCheckMiddleware = new DeviceCheckMiddleware();