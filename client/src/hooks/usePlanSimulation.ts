import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';

type PlanType = 'basics' | 'standard' | 'premium' | 'admin';

interface PlanFeatures {
  maxOpportunities: number | 'unlimited';
  hasLiveBetting: boolean;
  hasMLPredictions: boolean;
  hasAdvancedAnalytics: boolean;
  hasAPIAccess: boolean;
  hasAdminAccess: boolean;
}

const PLAN_FEATURES: Record<PlanType, PlanFeatures> = {
  basics: {
    maxOpportunities: 50,
    hasLiveBetting: false,
    hasMLPredictions: false,
    hasAdvancedAnalytics: false,
    hasAPIAccess: false,
    hasAdminAccess: false,
  },
  standard: {
    maxOpportunities: 'unlimited',
    hasLiveBetting: true,
    hasMLPredictions: true,
    hasAdvancedAnalytics: false,
    hasAPIAccess: false,
    hasAdminAccess: false,
  },
  premium: {
    maxOpportunities: 'unlimited',
    hasLiveBetting: true,
    hasMLPredictions: true,
    hasAdvancedAnalytics: true,
    hasAPIAccess: true,
    hasAdminAccess: false,
  },
  admin: {
    maxOpportunities: 'unlimited',
    hasLiveBetting: true,
    hasMLPredictions: true,
    hasAdvancedAnalytics: true,
    hasAPIAccess: true,
    hasAdminAccess: true,
  }
};

export function usePlanSimulation() {
  const { user, isAuthenticated } = useAuth();
  const [simulatedPlan, setSimulatedPlan] = useState<PlanType | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);

  useEffect(() => {
    // Check if we're simulating user experience
    const shouldSimulate = localStorage.getItem('simulateUserExperience') === 'true';
    const selectedPlan = localStorage.getItem('selectedPlan') as PlanType;
    
    if (shouldSimulate && selectedPlan) {
      setIsSimulating(true);
      setSimulatedPlan(selectedPlan);
    } else {
      setIsSimulating(false);
      setSimulatedPlan(null);
    }

    // Also check URL parameters on page load (in case redirect happens)
    const urlParams = new URLSearchParams(window.location.search);
    const planFromURL = urlParams.get('plan') as PlanType;
    if (planFromURL && ['basics', 'standard', 'premium'].includes(planFromURL)) {
      localStorage.setItem('selectedPlan', planFromURL);
      localStorage.setItem('simulateUserExperience', 'true');
      setIsSimulating(true);
      setSimulatedPlan(planFromURL);
    }
  }, []);

  // Determine effective plan
  const getEffectivePlan = (): PlanType => {
    if (isSimulating && simulatedPlan) {
      return simulatedPlan;
    }
    
    if (!isAuthenticated) return 'basics';
    
    // Check if user is admin
    if ((user as any)?.role === 'admin' || (user as any)?.email === 'ubiquocorp@gmail.com') {
      return 'admin';
    }
    
    // Map user plan to our plan types
    const userPlan = (user as any)?.plan?.toLowerCase();
    if (userPlan === 'premium') return 'premium';
    if (userPlan === 'standard') return 'standard';
    return 'basics';
  };

  const effectivePlan = getEffectivePlan();
  const features = PLAN_FEATURES[effectivePlan];

  const exitSimulation = () => {
    localStorage.removeItem('simulateUserExperience');
    localStorage.removeItem('selectedPlan');
    setIsSimulating(false);
    setSimulatedPlan(null);
    window.location.reload();
  };

  const hasAccess = (feature: keyof PlanFeatures): boolean => {
    return Boolean(features[feature]);
  };

  const getPlanDisplayName = (): string => {
    const planNames = {
      basics: 'Basics Plan',
      standard: 'Standard Plan', 
      premium: 'Premium Plan',
      admin: 'Admin'
    };
    return planNames[effectivePlan];
  };

  const getPlanPrice = (): string => {
    const planPrices = {
      basics: '€99/month',
      standard: '€299/month',
      premium: '€599/month', 
      admin: 'Admin Access'
    };
    return planPrices[effectivePlan];
  };

  return {
    effectivePlan,
    features,
    isSimulating,
    simulatedPlan,
    hasAccess,
    exitSimulation,
    getPlanDisplayName,
    getPlanPrice,
    isAdmin: effectivePlan === 'admin'
  };
}