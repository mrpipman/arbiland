import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Crown, Zap, Star, X } from "lucide-react";
import { useLocation } from "wouter";

interface UpsellModalProps {
  isOpen: boolean;
  onClose: () => void;
  trigger: string; // What triggered the upsell
  feature: string; // Which feature they tried to access
}

const upsellTriggers = {
  limit_reached: {
    title: "You've Reached Your Limit",
    description: "Upgrade to continue using this feature",
    urgency: "medium"
  },
  feature_locked: {
    title: "Premium Feature",
    description: "This feature is available with our premium plans",
    urgency: "low"
  },
  analytics_access: {
    title: "Advanced Analytics",
    description: "Get deeper insights with premium analytics tools",
    urgency: "medium"
  },
  kelly_optimization: {
    title: "Kelly Criterion Optimization",
    description: "Maximize your profits with advanced stake calculation",
    urgency: "high"
  }
};

const plans = [
  {
    name: "Premium",
    price: 29.99,
    popular: true,
    features: [
      "Unlimited SureBets",
      "Advanced Analytics",
      "Kelly Criterion Optimization",
      "Priority Support",
      "Real-time Notifications"
    ]
  },
  {
    name: "Professional",
    price: 49.99,
    popular: false,
    features: [
      "Everything in Premium",
      "API Access",
      "Custom Webhooks",
      "White-label Options",
      "Dedicated Account Manager"
    ]
  }
];

export function UpsellModal({ isOpen, onClose, trigger, feature }: UpsellModalProps) {
  const [, setLocation] = useLocation();
  const [selectedPlan, setSelectedPlan] = useState("Premium");

  const triggerData = upsellTriggers[trigger as keyof typeof upsellTriggers] || upsellTriggers.feature_locked;

  const handleUpgrade = (planName: string) => {
    const plan = plans.find(p => p.name === planName);
    if (plan) {
      setLocation(`/checkout?plan=${planName.toLowerCase()}&name=${planName}&price=${plan.price}`);
      onClose();
    }
  };

  const handleDismiss = () => {
    // Track dismissal for analytics
    localStorage.setItem(`upsell_dismissed_${trigger}_${feature}`, Date.now().toString());
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Crown className="h-6 w-6 text-yellow-500" />
              <DialogTitle>{triggerData.title}</DialogTitle>
            </div>
            <Button variant="ghost" size="sm" onClick={handleDismiss}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          <DialogDescription>
            {triggerData.description}
          </DialogDescription>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-6 mt-6">
          {plans.map((plan) => (
            <Card 
              key={plan.name}
              className={`relative ${plan.popular ? 'border-primary shadow-lg' : ''} ${
                selectedPlan === plan.name ? 'ring-2 ring-primary' : ''
              } cursor-pointer transition-all`}
              onClick={() => setSelectedPlan(plan.name)}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary">
                    <Star className="h-3 w-3 mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardHeader className="text-center">
                <CardTitle className="flex items-center justify-center gap-2">
                  {plan.name}
                  {plan.name === "Professional" && <Zap className="h-5 w-5 text-yellow-500" />}
                </CardTitle>
                <div className="text-3xl font-bold">
                  ${plan.price}
                  <span className="text-sm font-normal text-muted-foreground">/month</span>
                </div>
              </CardHeader>

              <CardContent>
                <ul className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  className="w-full mt-6"
                  variant={plan.popular ? "default" : "outline"}
                  onClick={() => handleUpgrade(plan.name)}
                >
                  Upgrade to {plan.name}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex justify-center mt-6 pt-6 border-t">
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">
              All plans include 14-day free trial • Cancel anytime
            </p>
            <Button variant="ghost" size="sm" onClick={handleDismiss}>
              Maybe later
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Hook to manage upsell modal state
export function useUpsellModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [trigger, setTrigger] = useState("");
  const [feature, setFeature] = useState("");

  const showUpsell = (triggerType: string, featureType: string) => {
    // Check if user recently dismissed this upsell
    const dismissedKey = `upsell_dismissed_${triggerType}_${featureType}`;
    const dismissed = localStorage.getItem(dismissedKey);
    
    if (dismissed) {
      const dismissedTime = parseInt(dismissed);
      const daysPassed = (Date.now() - dismissedTime) / (1000 * 60 * 60 * 24);
      
      // Don't show again for 7 days
      if (daysPassed < 7) {
        return;
      }
    }

    setTrigger(triggerType);
    setFeature(featureType);
    setIsOpen(true);
  };

  const closeUpsell = () => {
    setIsOpen(false);
  };

  return {
    isOpen,
    trigger,
    feature,
    showUpsell,
    closeUpsell
  };
}