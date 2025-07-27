export interface Notification {
  id: string;
  userId: string;
  type: 'arbitrage' | 'valuebet' | 'system' | 'achievement' | 'warning';
  title: string;
  message: string;
  data?: any;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  isRead: boolean;
  createdAt: Date;
  expiresAt?: Date;
}

export interface NotificationPreferences {
  userId: string;
  arbitrageAlerts: boolean;
  valueBetAlerts: boolean;
  systemNotifications: boolean;
  achievementNotifications: boolean;
  emailDigest: boolean;
  pushNotifications: boolean;
  minProfitThreshold: number;
  maxNotificationsPerHour: number;
}

export interface ArbitrageAlert {
  id: string;
  bookmaker1: string;
  bookmaker2: string;
  sport: string;
  event: string;
  market: string;
  profit: number;
  profitPercentage: number;
  stakes: {
    bookmaker1: number;
    bookmaker2: number;
  };
  odds: {
    bookmaker1: number;
    bookmaker2: number;
  };
  expiresAt: Date;
}

export type NotificationPayload = {
  arbitrage: ArbitrageAlert;
  valuebet: {
    bookmaker: string;
    sport: string;
    event: string;
    expectedValue: number;
    odds: number;
    stake: number;
  };
  system: {
    message: string;
    action?: string;
    url?: string;
  };
  achievement: {
    title: string;
    description: string;
    badge: string;
    reward?: string;
  };
  warning: {
    message: string;
    severity: 'low' | 'medium' | 'high';
    action?: string;
  };
};