import { useState, useEffect, useCallback, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

export interface PlanLimits {
  basics: {
    surebetsPerDay: 50;
    liveStreaming: true;
    mlPredictions: false;
    realTimeNotifications: true;
    analytics: true;
    kellyCriterion: true;
    dutchMatching: true;
    apiAccess: false;
    prioritySupport: false;
    bookmakerAccess: 50;
  };
  standard: {
    surebetsPerDay: -1; // unlimited
    liveStreaming: true;
    mlPredictions: true;
    realTimeNotifications: true;
    analytics: true;
    kellyCriterion: true;
    dutchMatching: true;
    apiAccess: true;
    prioritySupport: true;
    bookmakerAccess: -1;
    advancedFilters: true;
  };
  premium: {
    surebetsPerDay: -1; // unlimited
    liveStreaming: true;
    mlPredictions: true;
    realTimeNotifications: true;
    analytics: true;
    kellyCriterion: true;
    dutchMatching: true;
    apiAccess: true;
    prioritySupport: true;
    bookmakerAccess: -1;
    advancedFilters: true;
    whiteLabel: true;
    customIntegrations: true;
    betExecutor: true;
    strategicDashboard: true;
  };
}

const planHierarchy = {
  trial: 0,
  basics: 1,
  standard: 2,
  premium: 3,
  admin: 999 // Admin has access to everything
};

const planLimits: PlanLimits = {
  basics: {
    surebetsPerDay: 50,
    liveStreaming: true,
    mlPredictions: false,
    realTimeNotifications: true,
    analytics: true,
    kellyCriterion: true,
    dutchMatching: true,
    apiAccess: false,
    prioritySupport: false,
    bookmakerAccess: 50,
  },
  standard: {
    surebetsPerDay: -1,
    liveStreaming: true,
    mlPredictions: true,
    realTimeNotifications: true,
    analytics: true,
    kellyCriterion: true,
    dutchMatching: true,
    apiAccess: true,
    prioritySupport: true,
    bookmakerAccess: -1,
    advancedFilters: true,
  },
  premium: {
    surebetsPerDay: -1,
    liveStreaming: true,
    mlPredictions: true,
    realTimeNotifications: true,
    analytics: true,
    kellyCriterion: true,
    dutchMatching: true,
    apiAccess: true,
    prioritySupport: true,
    bookmakerAccess: -1,
    advancedFilters: true,
    whiteLabel: true,
    customIntegrations: true,
    betExecutor: true,
    strategicDashboard: true,
  }
};

export function usePaidAccess(requiredPlan?: "basics" | "standard" | "premium", feature?: string) {
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [dailyUsage, setDailyUsage] = useState(0);
  const [blockedFeature, setBlockedFeature] = useState<string>("");

  // Fetch current user from backend
  const { data: user, isLoading } = useQuery({
    queryKey: ['/api/auth/user'],
    queryFn: () => fetch('/api/auth/user').then(res => res.ok ? res.json() : null),
    retry: false
  });

  // Determine current plan and access level
  const currentPlan = useMemo(() => {
    if (!user) return "trial";
    
    // Admin users get highest access
    if (user.role === 'admin' || user.email === 'ubiquocorp@gmail.com') return "admin";
    
    return user.plan || "trial";
  }, [user]);

  const hasAccess = useMemo(() => {
    if (!requiredPlan) return true;
    return planHierarchy[currentPlan as keyof typeof planHierarchy] >= planHierarchy[requiredPlan];
  }, [currentPlan, requiredPlan]);

  // Function to check access and show upgrade modal if needed
  const checkFeatureAccess = useCallback((featureName?: string) => {
    if (!hasAccess) {
      setBlockedFeature(featureName || feature || "feature");
      setShowUpgradeModal(true);
      return false;
    }
    return true;
  }, [hasAccess, feature]);

  // Verifica limiti di utilizzo
  const checkUsageLimits = (feature: string): boolean => {
    if (!user || currentPlan === "trial") return false;
    
    const limits = planLimits[currentPlan as keyof PlanLimits];
    if (!limits) return false;

    // Controlla limite giornaliero SureBets
    if (feature === "surebets" && limits.surebetsPerDay !== -1) {
      return dailyUsage < limits.surebetsPerDay;
    }

    return true;
  };

  // Ottieni informazioni sui limiti per il piano corrente
  const getCurrentLimits = () => {
    // Admin has unlimited access
    if (currentPlan === "admin") {
      return {
        surebetsPerDay: -1,
        liveStreaming: true,
        mlPredictions: true,
        realTimeNotifications: true,
        analytics: true,
        kellyCriterion: true,
        dutchMatching: true,
        apiAccess: true,
        prioritySupport: true,
        bookmakerAccess: -1,
        advancedFilters: true,
        whiteLabel: true,
        customIntegrations: true,
        betExecutor: true,
        strategicDashboard: true,
      };
    }
    
    if (currentPlan === "trial") {
      return {
        surebetsPerDay: 5,
        liveStreaming: false,
        mlPredictions: false,
        realTimeNotifications: false,
        analytics: false,
        kellyCriterion: false,
        dutchMatching: false,
        apiAccess: false,
        prioritySupport: false,
        bookmakerAccess: 10,
      };
    }
    
    return planLimits[currentPlan as keyof PlanLimits] || planLimits.basics;
  };

  // Controlla se una feature specifica è disponibile
  const hasFeature = (feature: keyof PlanLimits[keyof PlanLimits]): boolean => {
    const limits = getCurrentLimits();
    return Boolean(limits[feature]);
  };

  // Incrementa l'utilizzo giornaliero (per SureBets)
  const incrementUsage = (feature: string, amount: number = 1) => {
    if (feature === "surebets") {
      setDailyUsage(prev => prev + amount);
    }
  };

  // Reset utilizzo giornaliero (dovrebbe essere chiamato da un cron job)
  const resetDailyUsage = () => {
    setDailyUsage(0);
  };

  // Simula il caricamento dell'utilizzo giornaliero dal localStorage
  useEffect(() => {
    const today = new Date().toDateString();
    const storedUsage = localStorage.getItem(`daily-usage-${today}`);
    if (storedUsage) {
      setDailyUsage(parseInt(storedUsage, 10));
    }
  }, []);

  // Salva l'utilizzo nel localStorage
  useEffect(() => {
    const today = new Date().toDateString();
    localStorage.setItem(`daily-usage-${today}`, dailyUsage.toString());
  }, [dailyUsage]);

  // Helper for admin access
  const isAdmin = currentPlan === "admin";
  const hasAdminAccess = () => isAdmin;
  
  return {
    user,
    hasAccess,
    currentPlan,
    requiredPlan,
    loading: isLoading,
    showUpgradeModal,
    setShowUpgradeModal,
    blockedFeature,
    checkFeatureAccess,
    checkUsageLimits,
    getCurrentLimits,
    hasFeature,
    incrementUsage,
    resetDailyUsage,
    dailyUsage,
    planLimits: getCurrentLimits(),
    isAdmin,
    hasAdminAccess,
  };
}

// Helper function for admin-only pages
export function useAdminAccess() {
  const { data: user } = useQuery({
    queryKey: ['/api/auth/user'],
    queryFn: () => fetch('/api/auth/user').then(res => res.ok ? res.json() : null),
    retry: false
  });
  
  const isAdmin = user?.role === 'admin' || user?.email === 'ubiquocorp@gmail.com';
  
  return {
    isAdmin,
    requireAdmin: () => {
      if (!isAdmin) {
        throw new Error('Admin access required');
      }
    }
  };
}