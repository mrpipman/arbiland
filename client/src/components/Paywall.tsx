import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Crown, Check } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useTranslation } from 'react-i18next';

interface PaywallProps {
  isOpen: boolean;
  onClose: () => void;
  feature: string;
  onUpgrade?: () => void;
}

export function PaywallModal({ isOpen, onClose, feature, onUpgrade }: PaywallProps) {
  const { t } = useTranslation();

  const handleUpgrade = () => {
    if (onUpgrade) {
      onUpgrade();
    } else {
      // Default upgrade action - redirect to upgrade page
      window.location.href = '/upgrade';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-center w-16 h-16 bg-warning-100 rounded-full mx-auto mb-4">
            <Crown className="w-8 h-8 text-warning-600" />
          </div>
          <DialogTitle className="text-center">
            {t('premiumFeatures')}
          </DialogTitle>
        </DialogHeader>
        
        <div className="text-center space-y-4">
          <p className="text-gray-600 mb-6">
            Upgrade to Pro to access {feature} and advanced analytics.
          </p>
          
          <div className="space-y-3 text-left">
            <div className="flex items-center text-sm text-gray-700">
              <Check className="w-4 h-4 text-success-500 mr-3" />
              ML-powered probability predictions
            </div>
            <div className="flex items-center text-sm text-gray-700">
              <Check className="w-4 h-4 text-success-500 mr-3" />
              Advanced Dutch matcher
            </div>
            <div className="flex items-center text-sm text-gray-700">
              <Check className="w-4 h-4 text-success-500 mr-3" />
              Priority support & API access
            </div>
            <div className="flex items-center text-sm text-gray-700">
              <Check className="w-4 h-4 text-success-500 mr-3" />
              Unlimited opportunities tracking
            </div>
          </div>
          
          <div className="flex space-x-3 pt-4">
            <Button variant="outline" className="flex-1" onClick={onClose}>
              Maybe Later
            </Button>
            <Button className="flex-1" onClick={handleUpgrade}>
              {t('upgradeNow')}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

interface WithPaidAccessOptions {
  feature: string;
  requiredPlan?: 'pro' | 'enterprise';
}

export function withPaidAccess<P extends object>(
  Component: React.ComponentType<P>,
  options: WithPaidAccessOptions
) {
  return function PaidAccessWrapper(props: P) {
    const { user } = useAuth();
    const [showPaywall, setShowPaywall] = React.useState(false);

    React.useEffect(() => {
      if (user && !(user as any).features?.includes(options.feature)) {
        setShowPaywall(true);
      }
    }, [user]);

    if (user && !(user as any).features?.includes(options.feature)) {
      return (
        <>
          <div className="relative">
            <div className="absolute inset-0 bg-gray-50 bg-opacity-75 z-10 flex items-center justify-center">
              <div className="text-center">
                <Crown className="w-12 h-12 text-warning-500 mx-auto mb-3" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Premium Feature</h3>
                <p className="text-gray-600 mb-4">Upgrade to access {options.feature}</p>
                <Button onClick={() => setShowPaywall(true)}>
                  Upgrade Now
                </Button>
              </div>
            </div>
            <div className="filter blur-sm pointer-events-none">
              <Component {...props} />
            </div>
          </div>
          <PaywallModal
            isOpen={showPaywall}
            onClose={() => setShowPaywall(false)}
            feature={options.feature}
          />
        </>
      );
    }

    return <Component {...props} />;
  };
}
