import React, { createContext, useContext, useEffect, useState } from 'react';

// LaunchDarkly-style feature flag configuration
interface FeatureFlag {
  key: string;
  enabled: boolean;
  variants?: Record<string, any>;
  targeting?: {
    userId?: string;
    userType?: string;
    percentage?: number;
  };
}

interface FeatureFlagContextType {
  isFeatureEnabled: (key: string) => boolean;
  getFeatureVariant: (key: string) => any;
  getAllFlags: () => Record<string, FeatureFlag>;
  updateFlag: (key: string, flag: Partial<FeatureFlag>) => void;
}

const FeatureFlagContext = createContext<FeatureFlagContextType | undefined>(undefined);

// Default feature flags configuration
const defaultFlags: Record<string, FeatureFlag> = {
  'new-kelly-calculator': {
    key: 'new-kelly-calculator',
    enabled: false,
    variants: {
      control: { algorithm: 'classic' },
      treatment: { algorithm: 'enhanced' }
    },
    targeting: { percentage: 50 }
  },
  'enhanced-notifications': {
    key: 'enhanced-notifications',
    enabled: true,
    variants: {
      control: { channels: ['email'] },
      treatment: { channels: ['email', 'push', 'sms'] }
    }
  },
  'gamification-badges': {
    key: 'gamification-badges',
    enabled: false,
    targeting: { percentage: 25 }
  },
  'real-time-chat': {
    key: 'real-time-chat',
    enabled: true
  },
  'advanced-analytics': {
    key: 'advanced-analytics',
    enabled: false,
    targeting: { userType: 'premium' }
  },
  'voice-bot-support': {
    key: 'voice-bot-support',
    enabled: false,
    targeting: { percentage: 10 }
  },
  'partner-marketplace': {
    key: 'partner-marketplace',
    enabled: false,
    targeting: { userType: 'admin' }
  }
};

export const FeatureFlagProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [flags, setFlags] = useState<Record<string, FeatureFlag>>(defaultFlags);
  const [userId, setUserId] = useState<string>('');
  const [userType, setUserType] = useState<string>('standard');

  useEffect(() => {
    // Load flags from localStorage or API
    const savedFlags = localStorage.getItem('feature-flags');
    if (savedFlags) {
      try {
        const parsedFlags = JSON.parse(savedFlags);
        setFlags({ ...defaultFlags, ...parsedFlags });
      } catch (error) {
        console.warn('Failed to parse saved feature flags');
      }
    }

    // Get user info for targeting
    const userInfo = localStorage.getItem('user-info');
    if (userInfo) {
      try {
        const { id, type } = JSON.parse(userInfo);
        setUserId(id);
        setUserType(type || 'standard');
      } catch (error) {
        console.warn('Failed to parse user info');
      }
    }
  }, []);

  const isFeatureEnabled = (key: string): boolean => {
    const flag = flags[key];
    if (!flag) return false;
    
    // Basic enabled check
    if (!flag.enabled) return false;
    
    // Targeting rules
    if (flag.targeting) {
      // User type targeting
      if (flag.targeting.userType && flag.targeting.userType !== userType) {
        return false;
      }
      
      // Percentage rollout
      if (flag.targeting.percentage !== undefined) {
        const hash = hashString(userId + key);
        const percentage = hash % 100;
        return percentage < flag.targeting.percentage;
      }
    }
    
    return true;
  };

  const getFeatureVariant = (key: string): any => {
    const flag = flags[key];
    if (!flag || !isFeatureEnabled(key)) return null;
    
    if (!flag.variants) return true;
    
    // A/B test variant selection
    const variants = Object.keys(flag.variants);
    if (variants.length === 0) return true;
    
    const hash = hashString(userId + key + 'variant');
    const variantIndex = hash % variants.length;
    const selectedVariant = variants[variantIndex];
    
    return flag.variants[selectedVariant];
  };

  const getAllFlags = (): Record<string, FeatureFlag> => {
    return flags;
  };

  const updateFlag = (key: string, flagUpdate: Partial<FeatureFlag>): void => {
    const updatedFlags = {
      ...flags,
      [key]: { ...flags[key], ...flagUpdate }
    };
    setFlags(updatedFlags);
    localStorage.setItem('feature-flags', JSON.stringify(updatedFlags));
  };

  return (
    <FeatureFlagContext.Provider value={{
      isFeatureEnabled,
      getFeatureVariant,
      getAllFlags,
      updateFlag
    }}>
      {children}
    </FeatureFlagContext.Provider>
  );
};

export const useFeatureFlags = (): FeatureFlagContextType => {
  const context = useContext(FeatureFlagContext);
  if (!context) {
    throw new Error('useFeatureFlags must be used within a FeatureFlagProvider');
  }
  return context;
};

// HOC for feature flag gating
export function withFeatureFlag<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  flagKey: string,
  fallbackComponent?: React.ComponentType<P>
) {
  return function WithFeatureFlagComponent(props: P) {
    const { isFeatureEnabled } = useFeatureFlags();
    
    if (isFeatureEnabled(flagKey)) {
      return <WrappedComponent {...props} />;
    }
    
    if (fallbackComponent) {
      const FallbackComponent = fallbackComponent;
      return <FallbackComponent {...props} />;
    }
    
    return null;
  };
}

// Variant HOC for A/B testing
export function withFeatureVariant<P extends object>(
  WrappedComponent: React.ComponentType<P & { variant: any }>,
  flagKey: string
) {
  return function WithFeatureVariantComponent(props: P) {
    const { getFeatureVariant } = useFeatureFlags();
    const variant = getFeatureVariant(flagKey);
    
    if (!variant) return null;
    
    return <WrappedComponent {...props} variant={variant} />;
  };
}

// Utility function for consistent hashing
function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash);
}

// Hook for tracking feature flag events
export const useFeatureFlagAnalytics = () => {
  const trackFeatureFlagEvent = (flagKey: string, event: string, properties?: Record<string, any>) => {
    // Track to analytics service
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'feature_flag_event', {
        event_category: 'feature_flags',
        event_label: flagKey,
        custom_map: {
          flag_key: flagKey,
          event_type: event,
          ...properties
        }
      });
    }
    
    // Also log for debugging
    console.log('Feature Flag Event:', { flagKey, event, properties });
  };

  return { trackFeatureFlagEvent };
};