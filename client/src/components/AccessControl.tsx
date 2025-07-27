// Access control components for the 4-tier system
import { ReactNode } from 'react';
import { useAccessControl } from '@/hooks/useAccessControl';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Crown, Lock, Zap, Clock, AlertTriangle } from 'lucide-react';
import { useLocation } from 'wouter';
import type { AccessLevel } from '@/lib/accessControl';

interface AccessGateProps {
  feature: keyof AccessLevel['features'];
  children: ReactNode;
  fallback?: ReactNode;
  showUpgrade?: boolean;
}

export function AccessGate({ feature, children, fallback, showUpgrade = true }: AccessGateProps) {
  const { hasFeature, getRequiredPlan, accessLevel, user } = useAccessControl();
  const [, setLocation] = useLocation();

  // Check if user has access to this feature
  if (hasFeature(feature)) {
    return <>{children}</>;
  }

  // Return custom fallback if provided
  if (fallback) {
    return <>{fallback}</>;
  }

  // Don't show upgrade prompt if disabled
  if (!showUpgrade) {
    return null;
  }

  const requiredPlan = getRequiredPlan(feature);
  const trialInfo = useAccessControl().getTrialInfo();

  return (
    <Card className="bg-gradient-to-br from-blue-950/50 to-purple-950/50 border border-blue-500/30 backdrop-blur-sm">
      <CardHeader className="text-center pb-4">
        <div className="flex justify-center mb-4">
          <div className="relative">
            <Crown className="w-8 h-8 text-yellow-400" />
            <Lock className="w-4 h-4 text-gray-400 absolute -bottom-1 -right-1" />
          </div>
        </div>
        <CardTitle className="text-white text-lg">Premium Feature</CardTitle>
        <p className="text-gray-300 text-sm">
          This feature requires {requiredPlan ? `${requiredPlan} plan` : 'a premium subscription'} or higher.
        </p>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Trial Status */}
        {trialInfo.isOnTrial && !trialInfo.expired && (
          <div className="flex items-center justify-center space-x-2 p-3 bg-blue-500/20 rounded-lg border border-blue-500/30">
            <Clock className="w-4 h-4 text-blue-400" />
            <span className="text-blue-300 text-sm">
              {trialInfo.daysLeft} days left in trial
            </span>
          </div>
        )}

        {/* Trial Expired */}
        {trialInfo.expired && (
          <div className="flex items-center justify-center space-x-2 p-3 bg-red-500/20 rounded-lg border border-red-500/30">
            <AlertTriangle className="w-4 h-4 text-red-400" />
            <span className="text-red-300 text-sm">
              Trial expired - Upgrade to continue
            </span>
          </div>
        )}

        {/* Current Plan Badge */}
        <div className="flex justify-center">
          <Badge variant="secondary" className="bg-white/10 text-gray-300">
            Current Plan: {accessLevel.name.toUpperCase()}
          </Badge>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <Button 
            onClick={() => setLocation('/plans')}
            className="flex-1 bg-gradient-to-r from-[#00d4aa] to-green-500 hover:from-[#00c199] hover:to-green-600 text-white"
          >
            <Zap className="w-4 h-4 mr-2" />
            Upgrade Now
          </Button>
          
          {!trialInfo.isOnTrial && (
            <Button 
              variant="outline" 
              onClick={() => setLocation('/plans')}
              className="flex-1 border-gray-600 text-gray-300 hover:bg-white/10"
            >
              Start Free Trial
            </Button>
          )}
        </div>

        {/* Feature Preview (Blurred/Disabled Version) */}
        {children && (
          <div className="mt-6 opacity-30 pointer-events-none blur-sm">
            {children}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Specialized components for common use cases
export function AdminGate({ children, fallback }: { children: ReactNode; fallback?: ReactNode }) {
  const { isAdmin } = useAccessControl();
  
  if (isAdmin()) {
    return <>{children}</>;
  }
  
  return <>{fallback || null}</>;
}

export function PaidPlanGate({ children, fallback }: { children: ReactNode; fallback?: ReactNode }) {
  const { isPaidUser, isAdmin } = useAccessControl();
  
  if (isAdmin() || isPaidUser()) {
    return <>{children}</>;
  }
  
  return <>{fallback || null}</>;
}

// Route-level protection
export function RouteGuard({ route, children }: { route: string; children: ReactNode }) {
  const { canAccessRoute } = useAccessControl();
  const [, setLocation] = useLocation();
  
  if (!canAccessRoute(route)) {
    // Redirect to upgrade page or show access denied
    return (
      <div className="min-h-screen bg-[#0B193D] flex items-center justify-center p-6">
        <Card className="max-w-md bg-gradient-to-br from-red-950/50 to-orange-950/50 border border-red-500/30">
          <CardHeader className="text-center">
            <Lock className="w-12 h-12 text-red-400 mx-auto mb-4" />
            <CardTitle className="text-white">Access Denied</CardTitle>
            <p className="text-gray-300">You don't have permission to access this page.</p>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <Button onClick={() => setLocation('/plans')} className="w-full bg-[#00d4aa] hover:bg-[#00c199]">
              Upgrade Plan
            </Button>
            <Button onClick={() => setLocation('/')} variant="outline" className="w-full">
              Back to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }
  
  return <>{children}</>;
}

// Usage indicator showing current limits
export function UsageIndicator({ 
  feature, 
  current, 
  max, 
  label 
}: { 
  feature: keyof AccessLevel['features']; 
  current: number; 
  max: number; 
  label: string; 
}) {
  const { isAdmin, accessLevel } = useAccessControl();
  const [, setLocation] = useLocation();
  
  if (isAdmin()) {
    return (
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-400">{label}</span>
        <Badge variant="outline" className="text-green-400 border-green-400/50">
          Unlimited
        </Badge>
      </div>
    );
  }

  const percentage = (current / max) * 100;
  const isNearLimit = percentage >= 80;
  const isAtLimit = current >= max;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-400">{label}</span>
        <span className={`font-medium ${isAtLimit ? 'text-red-400' : isNearLimit ? 'text-yellow-400' : 'text-gray-300'}`}>
          {current} / {max === Infinity ? '∞' : max}
        </span>
      </div>
      
      {max !== Infinity && (
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all ${
              isAtLimit ? 'bg-red-500' : 
              isNearLimit ? 'bg-yellow-500' : 
              'bg-[#00d4aa]'
            }`}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>
      )}
      
      {isAtLimit && (
        <div className="flex items-center space-x-2 text-xs">
          <AlertTriangle className="w-3 h-3 text-red-400" />
          <span className="text-red-400">Limit reached</span>
          <Button 
            size="sm" 
            variant="link" 
            onClick={() => setLocation('/plans')}
            className="h-auto p-0 text-[#00d4aa] hover:text-[#00c199]"
          >
            Upgrade
          </Button>
        </div>
      )}
    </div>
  );
}

// Plan comparison component
export function PlanBadge() {
  const { accessLevel, user, getTrialInfo } = useAccessControl();
  const trialInfo = getTrialInfo();
  
  const getBadgeColor = () => {
    if (user?.role === 'admin') return 'bg-purple-600';
    switch (accessLevel.level) {
      case 0: return 'bg-gray-600';
      case 1: return 'bg-blue-600';
      case 2: return 'bg-green-600';
      case 3: return 'bg-yellow-600';
      default: return 'bg-gray-600';
    }
  };
  
  return (
    <Badge className={`${getBadgeColor()} text-white font-medium`}>
      {user?.role === 'admin' ? 'ADMIN' : accessLevel.name.toUpperCase()}
      {trialInfo.isOnTrial && !trialInfo.expired && ' (TRIAL)'}
    </Badge>
  );
}