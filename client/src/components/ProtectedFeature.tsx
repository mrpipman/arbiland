import { usePaidAccess } from "@/hooks/usePaidAccess";
import { UpgradeModal } from "./UpgradeModal";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProtectedFeatureProps {
  requiredPlan: "basics" | "standard" | "premium";
  feature: string;
  children: React.ReactNode;
  fallbackComponent?: React.ReactNode;
}

export function ProtectedFeature({ requiredPlan, feature, children, fallbackComponent }: ProtectedFeatureProps) {
  const { 
    hasAccess, 
    currentPlan, 
    showUpgradeModal, 
    setShowUpgradeModal, 
    blockedFeature,
    checkFeatureAccess 
  } = usePaidAccess(requiredPlan, feature);

  if (hasAccess) {
    return <>{children}</>;
  }

  const defaultFallback = (
    <div className="bg-white/5 border border-white/10 rounded-lg p-6 text-center">
      <div className="w-12 h-12 bg-[#00d4aa]/20 rounded-lg flex items-center justify-center mx-auto mb-4 border border-white/10">
        <Lock className="w-6 h-6 text-[#00d4aa]" />
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">
        {feature} - {requiredPlan.charAt(0).toUpperCase() + requiredPlan.slice(1)} Feature
      </h3>
      <p className="text-gray-300 mb-4">
        Upgrade your plan to access this feature and unlock more powerful trading tools.
      </p>
      <Button 
        onClick={() => checkFeatureAccess(feature)}
        className="bg-[#00d4aa] hover:bg-[#00c199] text-white"
      >
        Upgrade Plan
      </Button>
      
      <UpgradeModal
        isOpen={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
        currentPlan={currentPlan}
        requiredPlan={requiredPlan}
        feature={blockedFeature}
      />
    </div>
  );

  return (
    <>
      {fallbackComponent || defaultFallback}
      <UpgradeModal
        isOpen={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
        currentPlan={currentPlan}
        requiredPlan={requiredPlan}
        feature={blockedFeature}
      />
    </>
  );
}