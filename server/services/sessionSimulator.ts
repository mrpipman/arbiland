export interface UserSchedule {
  userId: string;
  timezone: string;
  sessions: SessionSlot[];
  preferences: SchedulePreferences;
}

export interface SessionSlot {
  startTime: string;
  endTime: string;
  type: 'betting' | 'analysis' | 'break';
  intensity: 'low' | 'medium' | 'high';
}

export interface SchedulePreferences {
  maxSessionLength: number;
  preferredHours: number[];
  breakIntervals: number;
  riskLevel: 'conservative' | 'moderate' | 'aggressive';
}

export class SessionSimulator {
  async generateUserSchedule(userId: string, timezone: string = 'UTC'): Promise<UserSchedule> {
    // Mock schedule generation
    const sessions: SessionSlot[] = [
      {
        startTime: '09:00',
        endTime: '10:30',
        type: 'analysis',
        intensity: 'medium',
      },
      {
        startTime: '14:00',
        endTime: '15:00',
        type: 'betting',
        intensity: 'high',
      },
      {
        startTime: '19:00',
        endTime: '20:00',
        type: 'betting',
        intensity: 'low',
      },
    ];

    return {
      userId,
      timezone,
      sessions,
      preferences: {
        maxSessionLength: 90, // minutes
        preferredHours: [9, 14, 19],
        breakIntervals: 30,
        riskLevel: 'moderate',
      },
    };
  }
}

export const sessionSimulator = new SessionSimulator();