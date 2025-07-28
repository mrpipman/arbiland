import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Crown, Sparkles, Shield } from "lucide-react";

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentPlan: string;
  requiredPlan: string;
  feature: string;
}

export function UpgradeModal({ isOpen, onClose, currentPlan, requiredPlan, feature }: UpgradeModalProps) {
  const plans = {
    basics: {
      name: "Basics",
      price: "€99",
      icon: Shield,
      color: "text-[#00d4aa]",
      bgColor: "bg-[#00d4aa]/20",
      commission: "20%",
      features: [
        "50 arbitrage opportunities daily",
        "Live streaming & notifications", 
        "Analytics & Kelly Criterion",
        "Dutch matching tools",
        "50 bookmaker access"
      ]
    },
    standard: {
      name: "Standard",
      price: "€299", 
      icon: Sparkles,
      color: "text-[#00d4aa]",
      bgColor: "bg-[#00d4aa]/20",
      commission: "15%",
      features: [
        "Unlimited arbitrage opportunities",
        "ML predictions & advanced filters",
        "API access & priority support", 
        "Unlimited bookmaker access",
        "All Basics features included"
      ]
    },
    premium: {
      name: "Premium",
      price: "€599",
      icon: Crown,
      color: "text-[#00d4aa]",
      bgColor: "bg-[#00d4aa]/20", 
      commission: "10%",
      features: [
        "Automated bet executor",
        "Strategic dashboard & insights",
        "White-label solutions",
        "Custom integrations",
        "All Standard features included"
      ]
    }
  };

  const targetPlan = plans[requiredPlan as keyof typeof plans];
  
  const handleUpgrade = () => {
    // Redirect to checkout with selected plan
    window.location.href = `/checkout?plan=${requiredPlan}`;
  };

  if (!targetPlan) return null;

  const Icon = targetPlan.icon;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#0B193D] border border-white/10 text-white max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-xl font-bold text-white">
            Upgrade Required
          </DialogTitle>
        </DialogHeader>
        
        <div className="text-center py-6">
          <div className={`w-16 h-16 ${targetPlan.bgColor} rounded-xl flex items-center justify-center mx-auto mb-4 border border-white/10`}>
            <Icon className={`w-8 h-8 ${targetPlan.color}`} />
          </div>
          
          <p className="text-gray-300 mb-6">
            The <strong className="text-white">{feature}</strong> feature requires the <strong className="text-[#00d4aa]">{targetPlan.name} plan</strong> or higher.
          </p>

          <div className="bg-white/5 rounded-lg p-6 mb-6 border border-white/10">
            <div className="text-center mb-4">
              <h3 className="text-xl font-bold text-white mb-2">{targetPlan.name} Plan</h3>
              <div className="text-3xl font-bold text-[#00d4aa] mb-2">
                {targetPlan.price}<span className="text-lg text-gray-300">/month</span>
              </div>
              <Badge className="bg-[#00d4aa]/20 text-[#00d4aa] border border-[#00d4aa]/30">
                {targetPlan.commission} referral commission
              </Badge>
            </div>
            
            <div className="space-y-2">
              {targetPlan.features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <Check className="w-4 h-4 text-[#00d4aa] flex-shrink-0" />
                  <span className="text-gray-300 text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <Button 
              onClick={handleUpgrade}
              className="w-full bg-[#00d4aa] hover:bg-[#00c199] text-white"
            >
              Upgrade to {targetPlan.name}
            </Button>
            <Button 
              onClick={onClose}
              variant="outline"
              className="w-full border-white/20 text-white hover:bg-white/10"
            >
              Maybe Later
            </Button>
          </div>
          
          <p className="text-xs text-gray-400 mt-4">
            7-day free trial • Cancel anytime • No setup fees
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}