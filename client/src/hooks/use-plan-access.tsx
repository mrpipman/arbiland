import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/lib/auth";

export interface PlanAccess {
  hasAccess: boolean;
  currentPlan: string;
  planLimits: {
    maxSurebets: number;
    maxNotifications: number;
    hasAdvancedFeatures: boolean;
    hasAnalytics: boolean;
    hasPrioritySupport: boolean;
  };
}

export function usePlanAccess() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['/api/user/plan-access'],
    enabled: !!user,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
  });
}

export function useFeatureAccess(feature: string) {
  const { data: planAccess, isLoading } = usePlanAccess();

  const hasAccess = planAccess?.hasAccess && 
    (feature === 'analytics' ? planAccess.planLimits.hasAnalytics : 
     feature === 'advanced' ? planAccess.planLimits.hasAdvancedFeatures :
     feature === 'priority_support' ? planAccess.planLimits.hasPrioritySupport : 
     true);

  return {
    hasAccess,
    isLoading,
    currentPlan: planAccess?.currentPlan || 'free',
    planLimits: planAccess?.planLimits
  };
}