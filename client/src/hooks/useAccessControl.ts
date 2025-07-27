// Enhanced useAuth hook with access control
import { useAuth as useBaseAuth } from '@/lib/auth';
import { 
  getUserAccessLevel, 
  hasFeatureAccess, 
  hasRouteAccess, 
  getUpgradePath,
  type User,
  type AccessLevel 
} from '@/lib/accessControl';

export function useAccessControl() {
  const auth = useBaseAuth();
  const user = auth.user as User | null;
  
  // Get user's current access level
  const accessLevel: AccessLevel = getUserAccessLevel(user);
  
  // Helper functions
  const hasFeature = (feature: keyof AccessLevel['features']): boolean => {
    return hasFeatureAccess(user, feature);
  };
  
  const canAccessRoute = (route: string): boolean => {
    return hasRouteAccess(user, route);
  };
  
  const isAdmin = (): boolean => {
    return user?.role === 'admin' || false;
  };
  
  const isPaidUser = (): boolean => {
    return user?.plan && user.plan !== 'free' || false;
  };
  
  const getRequiredPlan = (feature: keyof AccessLevel['features']): string | null => {
    const upgrade = getUpgradePath(feature);
    return upgrade?.plan || null;
  };
  
  const getRemainingOpportunities = (): number => {
    // This would be calculated based on actual usage
    // For now, return max opportunities
    return accessLevel.maxOpportunities === Infinity ? 999999 : accessLevel.maxOpportunities;
  };
  
  const getTrialInfo = () => {
    if (!user?.isTrial || !user.trialEndsAt) {
      return { isOnTrial: false, daysLeft: 0, expired: false };
    }
    
    const now = new Date();
    const trialEnd = new Date(user.trialEndsAt);
    const diffTime = trialEnd.getTime() - now.getTime();
    const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return {
      isOnTrial: true,
      daysLeft: Math.max(0, daysLeft),
      expired: daysLeft <= 0
    };
  };
  
  return {
    // Base auth properties
    ...auth,
    user,
    
    // Access control properties
    accessLevel,
    
    // Helper functions
    hasFeature,
    canAccessRoute,
    isAdmin,
    isPaidUser,
    getRequiredPlan,
    getRemainingOpportunities,
    getTrialInfo,
  };
}

// Re-export for backward compatibility
export { useAuth } from '@/lib/auth';