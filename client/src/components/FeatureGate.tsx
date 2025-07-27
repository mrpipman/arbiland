import { ReactNode } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Crown, Lock, Zap, Clock } from 'lucide-react';
import { useLocation } from 'wouter';

interface FeatureGateProps {
  feature: string;
  children: ReactNode;
  fallback?: ReactNode;
  showTeaser?: boolean;
}

// Simple feature check based on user role for now
function hasAccess(user: any, feature: string): boolean {
  if (!user) return false;
  
  // Admin bypass
  if (user.role === 'admin') return true;
  
  // Feature mapping based on user plan
  const userPlan = user.plan || 'free';
  
  switch (feature) {
    case 'dutchCalculator':
      return ['basics', 'standard', 'premium'].includes(userPlan);
    case 'mlPredictions':
      return ['standard', 'premium'].includes(userPlan);
    case 'liveOpportunities':
      return ['standard', 'premium'].includes(userPlan);
    case 'apiAccess':
      return ['premium'].includes(userPlan);
    default:
      return true;
  }
}

export function FeatureGate({ feature, children, fallback, showTeaser = true }: FeatureGateProps) {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  // Check if user has access to this feature
  if (hasAccess(user, feature)) {
    return <>{children}</>;
  }

  // Show custom fallback if provided
  if (fallback) {
    return <>{fallback}</>;
  }

  // Default upgrade prompt with teaser
  if (!showTeaser) {
    return null;
  }

  // Simplified for now - can be enhanced later
  const userPlan = user?.plan || 'free';

  return (
    <Card className="bg-gradient-to-br from-blue-950/50 to-purple-950/50 border border-blue-500/30 backdrop-blur-sm">
      <CardHeader className="text-center pb-4">
        <div className="flex items-center justify-center mb-2">
          <div className="relative">
            <Crown className="w-8 h-8 text-yellow-400" />
            <Lock className="w-4 h-4 text-gray-400 absolute -bottom-1 -right-1" />
          </div>
        </div>
        <CardTitle className="text-white text-lg">Premium Feature</CardTitle>
        <p className="text-gray-300 text-sm">This feature requires a paid subscription plan.</p>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Current Plan Badge */}
        <div className="flex justify-center">
          <Badge variant="secondary" className="bg-white/10 text-gray-300">
            Current Plan: {userPlan.toUpperCase()}
          </Badge>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button 
            onClick={() => setLocation('/plans')}
            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
          >
            <Zap className="w-4 h-4 mr-2" />
            Upgrade Now
          </Button>
          
          <Button 
            variant="outline" 
            onClick={() => setLocation('/plans')}
            className="flex-1 border-gray-600 text-gray-300 hover:bg-white/10"
          >
            View Plans
          </Button>
        </div>

        {/* Feature Preview (Blurred/Disabled Version) */}
        {showTeaser && (
          <div className="relative mt-4">
            <div className="absolute inset-0 bg-gray-900/80 backdrop-blur-sm z-10 rounded-lg flex items-center justify-center">
              <div className="text-center text-white">
                <Lock className="w-6 h-6 mx-auto mb-2" />
                <p className="text-sm">Preview Mode</p>
              </div>
            </div>
            <div className="opacity-50 pointer-events-none">
              {children}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Specialized components for common use cases
export function AdminGate({ children, fallback }: { children: ReactNode; fallback?: ReactNode }) {
  const { user } = useAuth();
  
  if (user?.role === 'admin') {
    return <>{children}</>;
  }
  
  return fallback ? <>{fallback}</> : (
    <Card className="bg-red-950/50 border border-red-500/30">
      <CardContent className="p-6 text-center">
        <Lock className="w-8 h-8 text-red-400 mx-auto mb-2" />
        <h3 className="text-white font-medium mb-1">Admin Access Required</h3>
        <p className="text-gray-300 text-sm">This section is only available to administrators.</p>
      </CardContent>
    </Card>
  );
}

export function PaidPlanGate({ children, fallback }: { children: ReactNode; fallback?: ReactNode }) {
  const { user } = useAuth();
  
  if (user?.role === 'admin' || (user?.plan && user.plan !== 'free')) {
    return <>{children}</>;
  }
  
  return fallback ? <>{fallback}</> : (
    <FeatureGate feature="dutchCalculator" showTeaser={false}>
      {children}
    </FeatureGate>
  );
}