import { Request, Response, NextFunction } from 'express';

export interface AuthorizedUser {
  id: number;
  role: 'admin' | 'user';
  plan: 'free' | 'basics' | 'standard' | 'premium';
  isTrial: boolean;
  trialEndsAt?: Date;
  subscriptionExpiresAt?: Date;
  isActive: boolean;
}

// Feature access mapping per plan
export const PLAN_FEATURES = {
  free: {
    maxOpportunities: 10,
    dutchCalculator: false,
    mlPredictions: false,
    liveOpportunities: false,
    apiAccess: false,
    advancedAnalytics: false,
    prioritySupport: false,
    whiteLabel: false
  },
  basics: {
    maxOpportunities: 50,
    dutchCalculator: true,
    mlPredictions: false,
    liveOpportunities: false,
    apiAccess: false,
    advancedAnalytics: false,
    prioritySupport: false,
    whiteLabel: false
  },
  standard: {
    maxOpportunities: 200,
    dutchCalculator: true,
    mlPredictions: true,
    liveOpportunities: true,
    apiAccess: false,
    advancedAnalytics: true,
    prioritySupport: true,
    whiteLabel: false
  },
  premium: {
    maxOpportunities: 1000,
    dutchCalculator: true,
    mlPredictions: true,
    liveOpportunities: true,
    apiAccess: true,
    advancedAnalytics: true,
    prioritySupport: true,
    whiteLabel: true
  }
} as const;

// Admin bypass: admins get all features regardless of plan
export function getUserFeatures(user: AuthorizedUser) {
  if (user.role === 'admin') {
    return {
      ...PLAN_FEATURES.premium,
      maxOpportunities: Infinity, // Unlimited for admins
      adminAccess: true
    };
  }

  // Check trial status
  if (user.isTrial && user.trialEndsAt && new Date() > user.trialEndsAt) {
    return PLAN_FEATURES.free; // Trial expired, downgrade to free
  }

  // Check subscription status
  if (user.subscriptionExpiresAt && new Date() > user.subscriptionExpiresAt) {
    return PLAN_FEATURES.free; // Subscription expired, downgrade to free
  }

  return PLAN_FEATURES[user.plan] || PLAN_FEATURES.free;
}

// Middleware factory for specific feature checks
export function requireFeature(feature: keyof typeof PLAN_FEATURES.premium) {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = req.user as AuthorizedUser;
    
    if (!user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const userFeatures = getUserFeatures(user);
    
    if (!userFeatures[feature]) {
      return res.status(403).json({ 
        message: 'Upgrade required', 
        feature,
        currentPlan: user.plan,
        requiredPlan: getMinimumPlanForFeature(feature)
      });
    }

    next();
  };
}

// Admin-only middleware
export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const user = req.user as AuthorizedUser;
  
  if (!user) {
    return res.status(401).json({ message: 'Authentication required' });
  }

  if (user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required' });
  }

  next();
}

// Paid plan middleware (excludes free plan)
export function requirePaidPlan(req: Request, res: Response, next: NextFunction) {
  const user = req.user as AuthorizedUser;
  
  if (!user) {
    return res.status(401).json({ message: 'Authentication required' });
  }

  if (user.role === 'admin') {
    return next(); // Admins bypass plan restrictions
  }

  const userFeatures = getUserFeatures(user);
  
  if (user.plan === 'free') {
    return res.status(403).json({ 
      message: 'Paid subscription required',
      currentPlan: user.plan,
      trialExpired: user.isTrial && user.trialEndsAt && new Date() > user.trialEndsAt
    });
  }

  next();
}

// Helper function to get minimum plan required for a feature
function getMinimumPlanForFeature(feature: keyof typeof PLAN_FEATURES.premium): string {
  const plans = Object.entries(PLAN_FEATURES);
  
  for (const [planName, features] of plans) {
    if (features[feature]) {
      return planName;
    }
  }
  
  return 'premium';
}

// Usage rate limiting based on plan
export function createUsageLimiter(resource: 'opportunities' | 'predictions' | 'api_calls') {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = req.user as AuthorizedUser;
    
    if (!user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    if (user.role === 'admin') {
      return next(); // Admins have unlimited usage
    }

    const userFeatures = getUserFeatures(user);
    
    // Check daily limits (implementation would check Redis/DB for current usage)
    // For now, we'll implement the framework
    
    // Add usage tracking to request object
    (req as any).usageLimit = {
      resource,
      dailyLimit: getDailyLimit(userFeatures, resource),
      currentUsage: 0 // Would fetch from Redis/DB
    };
    
    next();
  };
}

function getDailyLimit(features: any, resource: string): number {
  switch (resource) {
    case 'opportunities':
      return features.maxOpportunities;
    case 'predictions':
      return features.mlPredictions ? 100 : 0;
    case 'api_calls':
      return features.apiAccess ? 1000 : 0;
    default:
      return 0;
  }
}

// Trial management helpers
export function isTrialExpired(user: AuthorizedUser): boolean {
  return user.isTrial && user.trialEndsAt ? new Date() > user.trialEndsAt : false;
}

export function getDaysLeftInTrial(user: AuthorizedUser): number {
  if (!user.isTrial || !user.trialEndsAt) return 0;
  
  const now = new Date();
  const trialEnd = user.trialEndsAt;
  const diffTime = trialEnd.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return Math.max(0, diffDays);
}