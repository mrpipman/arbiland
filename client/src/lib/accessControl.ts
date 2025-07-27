// Centralized Access Control System
// This defines the 4-tier access system for ArbiBoard

export type UserRole = 'admin' | 'user';
export type UserPlan = 'free' | 'basics' | 'standard' | 'premium';

export interface User {
  id: number;
  username: string;
  email: string;
  name: string | null;
  role: UserRole;
  plan: UserPlan;
  isTrial?: boolean;
  trialEndsAt?: string;
  subscriptionExpiresAt?: string;
}

export interface AccessLevel {
  level: number; // 0=Free, 1=Basics, 2=Standard, 3=Premium, 4=Admin
  name: string;
  maxOpportunities: number;
  features: {
    // Core features
    scanner: boolean;
    liveOpportunities: boolean;
    dutchCalculator: boolean;
    mlPredictions: boolean;
    analytics: boolean;
    affiliate: boolean;
    
    // Advanced features
    apiAccess: boolean;
    advancedAnalytics: boolean;
    prioritySupport: boolean;
    whiteLabel: boolean;
    
    // Admin features
    adminDashboard: boolean;
    userManagement: boolean;
    systemSettings: boolean;
    competitiveIntelligence: boolean;
    strategicDashboard: boolean;
  };
}

// Define access levels for each tier
export const ACCESS_LEVELS: Record<string, AccessLevel> = {
  free: {
    level: 0,
    name: 'Free',
    maxOpportunities: 10,
    features: {
      scanner: true,
      liveOpportunities: false,
      dutchCalculator: false,
      mlPredictions: false,
      analytics: false,
      affiliate: true,
      apiAccess: false,
      advancedAnalytics: false,
      prioritySupport: false,
      whiteLabel: false,
      adminDashboard: false,
      userManagement: false,
      systemSettings: false,
      competitiveIntelligence: false,
      strategicDashboard: false,
    }
  },
  basics: {
    level: 1,
    name: 'Basics',
    maxOpportunities: 50,
    features: {
      scanner: true,
      liveOpportunities: true,
      dutchCalculator: true,
      mlPredictions: false,
      analytics: true,
      affiliate: true,
      apiAccess: false,
      advancedAnalytics: false,
      prioritySupport: false,
      whiteLabel: false,
      adminDashboard: false,
      userManagement: false,
      systemSettings: false,
      competitiveIntelligence: false,
      strategicDashboard: false,
    }
  },
  standard: {
    level: 2,
    name: 'Standard',
    maxOpportunities: 200,
    features: {
      scanner: true,
      liveOpportunities: true,
      dutchCalculator: true,
      mlPredictions: true,
      analytics: true,
      affiliate: true,
      apiAccess: false,
      advancedAnalytics: true,
      prioritySupport: true,
      whiteLabel: false,
      adminDashboard: false,
      userManagement: false,
      systemSettings: false,
      competitiveIntelligence: false,
      strategicDashboard: false,
    }
  },
  premium: {
    level: 3,
    name: 'Premium',
    maxOpportunities: 1000,
    features: {
      scanner: true,
      liveOpportunities: true,
      dutchCalculator: true,
      mlPredictions: true,
      analytics: true,
      affiliate: true,
      apiAccess: true,
      advancedAnalytics: true,
      prioritySupport: true,
      whiteLabel: true,
      adminDashboard: false,
      userManagement: false,
      systemSettings: false,
      competitiveIntelligence: false,
      strategicDashboard: false,
    }
  },
  admin: {
    level: 4,
    name: 'Admin',
    maxOpportunities: Infinity,
    features: {
      scanner: true,
      liveOpportunities: true,
      dutchCalculator: true,
      mlPredictions: true,
      analytics: true,
      affiliate: true,
      apiAccess: true,
      advancedAnalytics: true,
      prioritySupport: true,
      whiteLabel: true,
      adminDashboard: true,
      userManagement: true,
      systemSettings: true,
      competitiveIntelligence: true,
      strategicDashboard: true,
    }
  }
};

// Get user's access level
export function getUserAccessLevel(user: User | null): AccessLevel {
  if (!user) return ACCESS_LEVELS.free;
  
  // Admin bypass - always full access
  if (user.role === 'admin') {
    return ACCESS_LEVELS.admin;
  }
  
  // Check subscription status
  if (user.subscriptionExpiresAt && new Date() > new Date(user.subscriptionExpiresAt)) {
    return ACCESS_LEVELS.free;
  }
  
  // Check trial status
  if (user.isTrial && user.trialEndsAt && new Date() > new Date(user.trialEndsAt)) {
    return ACCESS_LEVELS.free;
  }
  
  return ACCESS_LEVELS[user.plan] || ACCESS_LEVELS.free;
}

// Check if user has access to a specific feature
export function hasFeatureAccess(user: User | null, feature: keyof AccessLevel['features']): boolean {
  const accessLevel = getUserAccessLevel(user);
  return accessLevel.features[feature];
}

// Get upgrade path for a feature
export function getUpgradePath(feature: keyof AccessLevel['features']): { plan: string; level: number } | null {
  const levels = Object.entries(ACCESS_LEVELS);
  
  for (const [plan, access] of levels) {
    if (access.features[feature] && plan !== 'admin') {
      return { plan, level: access.level };
    }
  }
  
  return null;
}

// Route access control mapping
export const ROUTE_ACCESS: Record<string, keyof AccessLevel['features']> = {
  '/': 'scanner',
  '/scanner': 'scanner',
  '/opportunities': 'liveOpportunities',
  '/matcher': 'dutchCalculator',
  '/predictions': 'mlPredictions',
  '/analytics': 'analytics',
  '/affiliate': 'affiliate',
  '/api-docs': 'apiAccess',
  '/admin/dashboard': 'adminDashboard',
  '/admin/users': 'userManagement',
  '/admin/settings': 'systemSettings',
  '/competitive-intelligence': 'competitiveIntelligence',
  '/strategic-dashboard': 'strategicDashboard',
};

// Check route access
export function hasRouteAccess(user: User | null, route: string): boolean {
  const requiredFeature = ROUTE_ACCESS[route];
  if (!requiredFeature) return true; // Public routes
  
  return hasFeatureAccess(user, requiredFeature);
}