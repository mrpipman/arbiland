import { CacheManager } from '../cache';

export interface UserSchedule {
  userId: string;
  timezone: string;
  sessions: SessionSlot[];
  preferences: SchedulePreferences;
  circadianData: CircadianData;
}

export interface SessionSlot {
  startTime: string;
  endTime: string;
  type: 'betting' | 'analysis' | 'break';
  intensity: 'low' | 'medium' | 'high';
  reason: string;
  betsCount: number;
  variance: number;
}

export interface SchedulePreferences {
  maxSessionLength: number;
  preferredHours: number[];
  breakIntervals: number;
  riskLevel: 'conservative' | 'moderate' | 'aggressive';
  bettingStyle: 'burst' | 'steady' | 'random';
}

export interface CircadianData {
  sunrise: string;
  sunset: string;
  businessHoursStart: string;
  businessHoursEnd: string;
  lunchBreakStart: string;
  lunchBreakEnd: string;
}

export class SessionSimulator {
  async generateUserSchedule(userId: string, timezone: string = 'UTC'): Promise<UserSchedule> {
    const circadianData = await this.calculateCircadianTiming(timezone);
    const preferences = await this.getUserPreferences(userId);
    
    const sessions = this.generateCircadianSessions(circadianData, preferences);
    
    const schedule: UserSchedule = {
      userId,
      timezone,
      sessions,
      preferences,
      circadianData
    };

    // Cache the schedule for the day
    const scheduleKey = `user_schedule:${userId}:${new Date().toISOString().split('T')[0]}`;
    await CacheManager.set(scheduleKey, schedule, 24 * 60 * 60); // 24 hours

    return schedule;
  }

  private async calculateCircadianTiming(timezone: string): Promise<CircadianData> {
    // Mock circadian calculation - in production would use geolocation and actual sunrise/sunset APIs
    const now = new Date();
    const businessStart = 9; // 9 AM
    const businessEnd = 17; // 5 PM
    
    return {
      sunrise: '06:30',
      sunset: '18:45',
      businessHoursStart: `${businessStart.toString().padStart(2, '0')}:00`,
      businessHoursEnd: `${businessEnd.toString().padStart(2, '0')}:00`,
      lunchBreakStart: '12:00',
      lunchBreakEnd: '13:00'
    };
  }

  private async getUserPreferences(userId: string): Promise<SchedulePreferences> {
    const prefsKey = `user_preferences:${userId}`;
    const cached = await CacheManager.get(prefsKey) as SchedulePreferences;
    
    return cached || {
      maxSessionLength: 90, // minutes
      preferredHours: [9, 14, 19],
      breakIntervals: 30,
      riskLevel: 'moderate',
      bettingStyle: 'burst'
    };
  }

  private generateCircadianSessions(circadianData: CircadianData, preferences: SchedulePreferences): SessionSlot[] {
    const sessions: SessionSlot[] = [];
    
    // Morning session - post-breakfast, high alertness
    if (preferences.preferredHours.includes(9)) {
      sessions.push({
        startTime: '09:15',
        endTime: '10:00',
        type: 'betting',
        intensity: 'high',
        reason: 'Morning peak alertness period',
        betsCount: this.calculateBetsCount(preferences, 'high'),
        variance: 0.1 // ±10% variance
      });
      
      // Break after morning session
      sessions.push({
        startTime: '10:00',
        endTime: '10:15',
        type: 'break',
        intensity: 'low',
        reason: 'Post-morning session break',
        betsCount: 0,
        variance: 0
      });
    }

    // Pre-lunch analysis session
    sessions.push({
      startTime: '11:30',
      endTime: '11:50',
      type: 'analysis',
      intensity: 'medium',
      reason: 'Pre-lunch market analysis',
      betsCount: 0,
      variance: 0
    });

    // Lunch break (respecting circadian rhythm)
    sessions.push({
      startTime: circadianData.lunchBreakStart,
      endTime: circadianData.lunchBreakEnd,
      type: 'break',
      intensity: 'low',
      reason: 'Lunch break - natural energy dip',
      betsCount: 0,
      variance: 0
    });

    // Afternoon session - moderate intensity
    if (preferences.preferredHours.includes(14)) {
      sessions.push({
        startTime: '14:30',
        endTime: '15:15',
        type: 'betting',
        intensity: 'medium',
        reason: 'Post-lunch recovery period',
        betsCount: this.calculateBetsCount(preferences, 'medium'),
        variance: 0.15 // ±15% variance
      });
      
      // Short break
      sessions.push({
        startTime: '15:15',
        endTime: '15:45',
        type: 'break',
        intensity: 'low',
        reason: 'Mid-afternoon break',
        betsCount: 0,
        variance: 0
      });
    }

    // Evening session - before dinner
    if (preferences.preferredHours.includes(19)) {
      sessions.push({
        startTime: '19:00',
        endTime: '19:30',
        type: 'betting',
        intensity: 'low',
        reason: 'Evening wind-down session',
        betsCount: this.calculateBetsCount(preferences, 'low'),
        variance: 0.2 // ±20% variance
      });
    }

    return sessions.filter(session => this.isSessionValid(session, preferences));
  }

  private calculateBetsCount(preferences: SchedulePreferences, intensity: 'low' | 'medium' | 'high'): number {
    const baseCount = {
      'conservative': { low: 3, medium: 5, high: 7 },
      'moderate': { low: 5, medium: 7, high: 10 },
      'aggressive': { low: 7, medium: 10, high: 15 }
    };

    const count = baseCount[preferences.riskLevel][intensity];
    
    // Apply betting style modifier
    switch (preferences.bettingStyle) {
      case 'burst': return Math.floor(count * 1.2); // More bets in shorter time
      case 'steady': return count; // Normal distribution
      case 'random': return Math.floor(count * (0.7 + Math.random() * 0.6)); // 70-130% of base
      default: return count;
    }
  }

  private isSessionValid(session: SessionSlot, preferences: SchedulePreferences): boolean {
    const sessionDuration = this.calculateSessionDuration(session.startTime, session.endTime);
    return sessionDuration <= preferences.maxSessionLength;
  }

  private calculateSessionDuration(startTime: string, endTime: string): number {
    const start = this.timeToMinutes(startTime);
    const end = this.timeToMinutes(endTime);
    return end - start;
  }

  private timeToMinutes(time: string): number {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  }

  async getAlternativeSlots(userId: string, overusedHour: number): Promise<SessionSlot[]> {
    const schedule = await this.generateUserSchedule(userId);
    
    // Find alternative slots that are not overused
    const alternatives = schedule.sessions.filter(session => {
      const sessionHour = parseInt(session.startTime.split(':')[0]);
      return sessionHour !== overusedHour && session.type === 'betting';
    });

    return alternatives.length > 0 ? alternatives : [{
      startTime: '16:00',
      endTime: '16:30',
      type: 'betting',
      intensity: 'low',
      reason: 'Alternative slot to reduce overuse pattern',
      betsCount: 3,
      variance: 0.1
    }];
  }

  async updateUserPreferences(userId: string, preferences: Partial<SchedulePreferences>): Promise<void> {
    const prefsKey = `user_preferences:${userId}`;
    const current = await this.getUserPreferences(userId);
    const updated = { ...current, ...preferences };
    
    await CacheManager.set(prefsKey, updated, 30 * 24 * 60 * 60); // 30 days
    
    console.log(`[SESSION_SIMULATOR] Updated preferences for user ${userId}:`, preferences);
  }
}

export const sessionSimulator = new SessionSimulator();