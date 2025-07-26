
import { Request, Response, NextFunction } from 'express';
import { redis } from '../cache';
import crypto from 'crypto';

interface DeviceCheckRequest extends Request {
  user?: { id: string };
}

export class DeviceCheckMiddleware {
  private readonly MAX_NEW_DEVICES_PER_MONTH = 3;
  private readonly OTP_EXPIRY = 10 * 60; // 10 minutes
  
  async handle(req: DeviceCheckRequest, res: Response, next: NextFunction) {
    if (!req.user?.id) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const userId = req.user.id;
    const deviceFingerprint = this.generateDeviceFingerprint(req);
    
    try {
      const isKnownDevice = await this.isDeviceKnown(userId, deviceFingerprint);
      
      if (!isKnownDevice) {
        const newDevicesThisMonth = await this.getNewDevicesCount(userId);
        
        if (newDevicesThisMonth >= this.MAX_NEW_DEVICES_PER_MONTH) {
          return res.status(403).json({
            error: 'Too many new devices',
            message: 'Additional KYC verification required',
            requiresKYC: true
          });
        }
        
        const isVerified = await this.checkDeviceVerification(userId, deviceFingerprint);
        
        if (!isVerified) {
          await this.sendOTP(userId);
          await this.logEvent(userId, 'NewDeviceDetected', {
            fingerprint: deviceFingerprint,
            userAgent: req.headers['user-agent'],
            ip: req.ip
          });
          
          return res.status(403).json({
            error: 'Device verification required',
            message: 'OTP sent to your registered email/phone',
            requiresOTP: true,
            deviceFingerprint
          });
        }
      }
      
      // Update device last seen
      await this.updateDeviceLastSeen(userId, deviceFingerprint);
      next();
      
    } catch (error) {
      console.error('Device check middleware error:', error);
      next(); // Allow request on errors
    }
  }
  
  private generateDeviceFingerprint(req: Request): string {
    const userAgent = req.headers['user-agent'] || '';
    const ip = req.ip || '';
    const acceptLanguage = req.headers['accept-language'] || '';
    const acceptEncoding = req.headers['accept-encoding'] || '';
    
    const fingerprint = `${userAgent}|${ip}|${acceptLanguage}|${acceptEncoding}`;
    return crypto.createHash('sha256').update(fingerprint).digest('hex');
  }
  
  private async isDeviceKnown(userId: string, fingerprint: string): Promise<boolean> {
    const deviceKey = `device:${userId}:${fingerprint}`;
    const device = await redis.get(deviceKey);
    return device !== null;
  }
  
  private async getNewDevicesCount(userId: string): Promise<number> {
    const currentMonth = new Date().toISOString().slice(0, 7); // YYYY-MM
    const countKey = `newDevices:${userId}:${currentMonth}`;
    const count = await redis.get(countKey);
    return count ? parseInt(count) : 0;
  }
  
  private async checkDeviceVerification(userId: string, fingerprint: string): Promise<boolean> {
    const verificationKey = `deviceVerified:${userId}:${fingerprint}`;
    const verified = await redis.get(verificationKey);
    return verified === 'true';
  }
  
  private async sendOTP(userId: string): Promise<string> {
    const otp = Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit OTP
    const otpKey = `otp:${userId}`;
    
    await redis.setex(otpKey, this.OTP_EXPIRY, otp);
    
    // Simulate sending OTP via email/SMS
    console.log(`OTP for user ${userId}: ${otp}`);
    
    // In real implementation, integrate with email/SMS service
    // await emailService.sendOTP(userId, otp);
    // await smsService.sendOTP(userId, otp);
    
    return otp;
  }
  
  async verifyDeviceOTP(userId: string, otp: string, deviceFingerprint: string): Promise<boolean> {
    const otpKey = `otp:${userId}`;
    const storedOTP = await redis.get(otpKey);
    
    if (storedOTP !== otp) {
      return false;
    }
    
    // Mark device as verified
    const verificationKey = `deviceVerified:${userId}:${deviceFingerprint}`;
    await redis.setex(verificationKey, 86400 * 30, 'true'); // 30 days
    
    // Add to known devices
    const deviceKey = `device:${userId}:${deviceFingerprint}`;
    await redis.setex(deviceKey, 86400 * 90, JSON.stringify({
      firstSeen: new Date().toISOString(),
      lastSeen: new Date().toISOString(),
      verified: true
    }));
    
    // Increment new devices count
    const currentMonth = new Date().toISOString().slice(0, 7);
    const countKey = `newDevices:${userId}:${currentMonth}`;
    await redis.incr(countKey);
    await redis.expire(countKey, 86400 * 32); // Expire after month
    
    // Clean up OTP
    await redis.del(otpKey);
    
    await this.logEvent(userId, 'DeviceVerified', {
      fingerprint: deviceFingerprint,
      timestamp: new Date().toISOString()
    });
    
    return true;
  }
  
  private async updateDeviceLastSeen(userId: string, fingerprint: string) {
    const deviceKey = `device:${userId}:${fingerprint}`;
    const device = await redis.get(deviceKey);
    
    if (device) {
      const deviceData = JSON.parse(device);
      deviceData.lastSeen = new Date().toISOString();
      await redis.setex(deviceKey, 86400 * 90, JSON.stringify(deviceData));
    }
  }
  
  private async logEvent(userId: string, event: string, data: any) {
    const eventKey = `deviceCheck:${userId}:${Date.now()}`;
    await redis.setex(eventKey, 86400 * 7, JSON.stringify({
      event,
      timestamp: new Date().toISOString(),
      data
    }));
  }
}

export const deviceCheckMiddleware = new DeviceCheckMiddleware();
