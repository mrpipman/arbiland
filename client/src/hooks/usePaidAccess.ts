import { useState, useEffect } from "react";
import { useSession } from "@/lib/auth";

export interface PlanLimits {
  starter: {
    surebetsPerDay: 5;
    liveStreaming: false;
    mlPredictions: false;
    realTimeNotifications: false;
    analytics: false;
    kellyCriterion: false;
    dutchMatching: false;
    apiAccess: false;
    prioritySupport: false;
  };
  pro: {
    surebetsPerDay: -1; // unlimited
    liveStreaming: true;
    mlPredictions: true;
    realTimeNotifications: true;
    analytics: true;
    kellyCriterion: true;
    dutchMatching: true;
    apiAccess: false;
    prioritySupport: true;
  };
  enterprise: {
    surebetsPerDay: -1; // unlimited
    liveStreaming: true;
    mlPredictions: true;
    realTimeNotifications: true;
    analytics: true;
    kellyCriterion: true;
    dutchMatching: true;
    apiAccess: true;
    prioritySupport: true;
    whiteLabel: true;
    customIntegrations: true;
  };
}

const planHierarchy = {
  free: 0,
  starter: 1,
  pro: 2,
  enterprise: 3
};

const planLimits: PlanLimits = {
  starter: {
    surebetsPerDay: 5,
    liveStreaming: false,
    mlPredictions: false,
    realTimeNotifications: false,
    analytics: false,
    kellyCriterion: false,
    dutchMatching: false,
    apiAccess: false,
    prioritySupport: false,
  },
  pro: {
    surebetsPerDay: -1,
    liveStreaming: true,
    mlPredictions: true,
    realTimeNotifications: true,
    analytics: true,
    kellyCriterion: true,
    dutchMatching: true,
    apiAccess: false,
    prioritySupport: true,
  },
  enterprise: {
    surebetsPerDay: -1,
    liveStreaming: true,
    mlPredictions: true,
    realTimeNotifications: true,
    analytics: true,
    kellyCriterion: true,
    dutchMatching: true,
    apiAccess: true,
    prioritySupport: true,
    whiteLabel: true,
    customIntegrations: true,
  }
};

export function usePaidAccess(requiredPlan: "starter" | "pro" | "enterprise") {
  const { session } = useSession();
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [dailyUsage, setDailyUsage] = useState(0);

  // Ottieni il piano dell'utente corrente (mock - in produzione verrebbe dal backend)
  const getCurrentUserPlan = (): keyof typeof planHierarchy => {
    if (!session) return "free";
    
    // Mock: simula diversi piani per testing
    const mockPlans = ["free", "starter", "pro", "enterprise"];
    const userId = session.user?.id || 1;
    return mockPlans[userId % mockPlans.length] as keyof typeof planHierarchy;
  };

  const currentPlan = getCurrentUserPlan();
  const hasAccess = planHierarchy[currentPlan] >= planHierarchy[requiredPlan];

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
    if (currentPlan === "free") {
      return {
        surebetsPerDay: 0,
        liveStreaming: false,
        mlPredictions: false,
        realTimeNotifications: false,
        analytics: false,
        kellyCriterion: false,
        dutchMatching: false,
        apiAccess: false,
        prioritySupport: false,
      };
    }
    
    return planLimits[currentPlan as keyof PlanLimits] || planLimits.starter;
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

  return {
    hasAccess,
    currentPlan,
    requiredPlan,
    showUpgradeModal,
    setShowUpgradeModal,
    checkUsageLimits,
    getCurrentLimits,
    hasFeature,
    incrementUsage,
    resetDailyUsage,
    dailyUsage,
    planLimits: getCurrentLimits(),
  };
}