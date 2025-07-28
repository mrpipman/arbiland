import { useState, useEffect } from "react";
import { useSession } from "@/lib/auth";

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

export function usePaidAccess(requiredPlan: "basics" | "standard" | "premium", feature?: string) {
  const { session } = useSession();
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [dailyUsage, setDailyUsage] = useState(0);
  const [blockedFeature, setBlockedFeature] = useState<string>("");

  // Ottieni il piano dell'utente corrente dal backend
  const getCurrentUserPlan = (): keyof typeof planHierarchy => {
    if (!session?.user) return "trial";
    
    // Check if user is admin
    if (session.user.role === 'admin') return "admin";
    
    // Get user plan from session data
    const userPlan = session.user.plan || "trial";
    return userPlan as keyof typeof planHierarchy;
  };

  const currentPlan = getCurrentUserPlan();
  const hasAccess = planHierarchy[currentPlan] >= planHierarchy[requiredPlan];

  // Function to check access and show upgrade modal if needed
  const checkFeatureAccess = (featureName?: string) => {
    if (!hasAccess) {
      setBlockedFeature(featureName || feature || "feature");
      setShowUpgradeModal(true);
      return false;
    }
    return true;
  };

  // Verifica limiti di utilizzo
  const checkUsageLimits = (feature: string): boolean => {
    if (!session || currentPlan === "free") return false;
    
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
    hasAccess,
    currentPlan,
    requiredPlan,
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
  const { session } = useSession();
  const isAdmin = session?.user?.role === 'admin';
  
  return {
    isAdmin,
    requireAdmin: () => {
      if (!isAdmin) {
        throw new Error('Admin access required');
      }
    }
  };
}