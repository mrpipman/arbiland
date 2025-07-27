import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, Crown, X, Zap, AlertTriangle } from 'lucide-react';
import { useLocation } from 'wouter';

export function TrialBanner() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [dismissed, setDismissed] = useState(false);

  // Don't show banner for admins or if dismissed
  if (user?.role === 'admin' || dismissed || !user) {
    return null;
  }

  // Simplified trial logic for now
  const userPlan = user?.plan || 'free';

  // Only show for free plan users
  if (userPlan !== 'free') {
    return null;
  }

  // Simple banner for free users
  const trialState = {
    icon: Crown,
    bgColor: 'bg-gradient-to-r from-blue-600/90 to-purple-600/90',
    borderColor: 'border-blue-500/50',
    title: 'Free Plan',
    message: 'Upgrade to access premium features and unlimited opportunities.',
    ctaText: 'View Plans',
    urgent: false
  };

  const Icon = trialState.icon;

  return (
    <Card className={`${trialState.bgColor} border ${trialState.borderColor} backdrop-blur-sm mb-6`}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0">
              <Icon className={`w-5 h-5 ${trialState.urgent ? 'text-white' : 'text-yellow-300'}`} />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2">
                <h3 className="text-white font-medium text-sm">
                  {trialState.title}
                </h3>
                {trialState.urgent && (
                  <Badge variant="destructive" className="text-xs px-2 py-0.5">
                    Action Required
                  </Badge>
                )}
              </div>
              <p className="text-gray-100 text-sm mt-0.5">
                {trialState.message}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Button
              size="sm"
              onClick={() => setLocation('/plans')}
              className={trialState.urgent 
                ? 'bg-white text-red-600 hover:bg-gray-100' 
                : 'bg-white/20 text-white hover:bg-white/30'
              }
            >
              <Zap className="w-3 h-3 mr-1" />
              {trialState.ctaText}
            </Button>
            
            {!trialState.urgent && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setDismissed(true)}
                className="text-gray-300 hover:text-white hover:bg-white/10 w-8 h-8 p-0"
              >
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Usage stats component to show plan limits
export function UsageIndicator({ 
  feature, 
  current, 
  max, 
  label 
}: { 
  feature: string; 
  current: number; 
  max: number; 
  label: string; 
}) {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  
  if (user?.role === 'admin') {
    return (
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-400">{label}</span>
        <Badge variant="outline" className="text-green-400 border-green-400/50">
          Unlimited
        </Badge>
      </div>
    );
  }

  const percentage = max > 0 ? (current / max) * 100 : 0;
  const isNearLimit = percentage >= 80;
  const isOverLimit = percentage >= 100;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-400">{label}</span>
        <span className={`font-medium ${
          isOverLimit ? 'text-red-400' : 
          isNearLimit ? 'text-orange-400' : 
          'text-gray-300'
        }`}>
          {current} / {max}
        </span>
      </div>
      
      <div className="w-full bg-gray-700 rounded-full h-2">
        <div 
          className={`h-2 rounded-full transition-all ${
            isOverLimit ? 'bg-red-500' :
            isNearLimit ? 'bg-orange-500' :
            'bg-blue-500'
          }`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
      
      {isNearLimit && (
        <div className="flex items-center justify-between">
          <span className={`text-xs ${isOverLimit ? 'text-red-400' : 'text-orange-400'}`}>
            {isOverLimit ? 'Limit exceeded' : 'Near limit'}
          </span>
          <Button 
            size="sm" 
            variant="link" 
            className="text-blue-400 hover:text-blue-300 text-xs p-0 h-auto"
            onClick={() => setLocation('/plans')}
          >
            Upgrade
          </Button>
        </div>
      )}
    </div>
  );
}