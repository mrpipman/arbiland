
import { redis } from '../cache';

interface UserSchedule {
  timezone: string;
  preferredHours: number[];
  slots: SessionSlot[];
  suggestions: string[];
}

interface SessionSlot {
  startTime: string;
  endTime: string;
  betsCount: number;
  pauseDuration: number;
  reason: string;
}

export class SessionSimulator {
  private readonly SESSION_SIZES = [4, 5, 6, 7, 8]; // Bets per session
  private readonly PAUSE_RANGES = [15, 20, 25, 30, 35, 40, 45]; // Minutes
  private readonly VARIANCE = 0.1; // 10% variance

  async generateUserSchedule(userId: string, timezone = 'UTC'): Promise<UserSchedule> {
    const userPrefs = await this.getUserPreferences(userId);
    const localTime = this.getLocalTime(timezone);
    
    const slots = this.generateSessionSlots(localTime, userPrefs);
    const suggestions = this.generateSuggestions(localTime, slots);
    
    return {
      timezone,
      preferredHours: userPrefs.preferredHours,
      slots,
      suggestions
    };
  }
  
  private async getUserPreferences(userId: string) {
    const prefsKey = `userPrefs:${userId}`;
    const prefs = await redis.get(prefsKey);
    
    if (prefs) {
      return JSON.parse(prefs);
    }
    
    // Default preferences
    return {
      preferredHours: [9, 10, 11, 14, 15, 16, 20, 21], // Business hours + evening
      riskTolerance: 'medium',
      sessionFrequency: 'normal'
    };
  }
  
  private getLocalTime(timezone: string) {
    const now = new Date();
    return {
      hour: now.getUTCHours(),
      minute: now.getUTCMinutes(),
      day: now.getUTCDay()
    };
  }
  
  private generateSessionSlots(localTime: any, prefs: any): SessionSlot[] {
    const slots: SessionSlot[] = [];
    const startHour = Math.max(6, Math.min(...prefs.preferredHours) - 1);
    const endHour = Math.min(23, Math.max(...prefs.preferredHours) + 1);
    
    let currentHour = startHour;
    
    while (currentHour < endHour) {
      if (this.isBusinessHour(currentHour) || prefs.preferredHours.includes(currentHour)) {
        const session = this.createSessionSlot(currentHour);
        slots.push(session);
        
        // Add pause after session
        const pauseMinutes = this.addVariance(
          this.PAUSE_RANGES[Math.floor(Math.random() * this.PAUSE_RANGES.length)]
        );
        
        currentHour += Math.ceil(pauseMinutes / 60);
      } else {
        currentHour++;
      }
    }
    
    return slots;
  }
  
  private createSessionSlot(hour: number): SessionSlot {
    const betsCount = this.addVariance(
      this.SESSION_SIZES[Math.floor(Math.random() * this.SESSION_SIZES.length)]
    );
    
    const startMinute = Math.floor(Math.random() * 60);
    const duration = betsCount * 2; // 2 minutes per bet
    
    const startTime = `${hour.toString().padStart(2, '0')}:${startMinute.toString().padStart(2, '0')}`;
    const endHour = hour + Math.floor((startMinute + duration) / 60);
    const endMinute = (startMinute + duration) % 60;
    const endTime = `${endHour.toString().padStart(2, '0')}:${endMinute.toString().padStart(2, '0')}`;
    
    return {
      startTime,
      endTime,
      betsCount,
      pauseDuration: this.addVariance(25), // 25min average pause
      reason: this.getSessionReason(hour)
    };
  }
  
  private isBusinessHour(hour: number): boolean {
    return hour >= 9 && hour <= 17;
  }
  
  private getSessionReason(hour: number): string {
    if (hour >= 6 && hour <= 8) return 'morning routine';
    if (hour >= 9 && hour <= 11) return 'morning work break';
    if (hour >= 12 && hour <= 13) return 'lunch break';
    if (hour >= 14 && hour <= 17) return 'afternoon session';
    if (hour >= 18 && hour <= 20) return 'evening session';
    if (hour >= 21 && hour <= 23) return 'night session';
    return 'flexible slot';
  }
  
  private addVariance(base: number): number {
    const variance = base * this.VARIANCE;
    const random = (Math.random() - 0.5) * 2 * variance;
    return Math.round(base + random);
  }
  
  private generateSuggestions(localTime: any, slots: SessionSlot[]): string[] {
    const suggestions: string[] = [];
    
    if (slots.length > 6) {
      suggestions.push('Consider reducing session frequency for better pattern diversity');
    }
    
    if (localTime.hour < 9 || localTime.hour > 22) {
      suggestions.push('Current time is outside optimal betting hours');
    }
    
    const totalBets = slots.reduce((sum, slot) => sum + slot.betsCount, 0);
    if (totalBets > 50) {
      suggestions.push('Daily bet count exceeds recommended limits');
    }
    
    return suggestions;
  }
}

export const sessionSimulator = new SessionSimulator();
