import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Zap, Crown, Building } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  requiredPlan?: "starter" | "pro" | "enterprise";
  feature?: string;
}

const planFeatures = {
  starter: {
    name: "Starter",
    price: "€9.99",
    period: "mese",
    icon: Zap,
    color: "bg-green-500",
    features: [
      "5 SureBets al giorno",
      "Notifiche base",
      "Dashboard essenziale",
      "Supporto email"
    ]
  },
  pro: {
    name: "Pro",
    price: "€29.99",
    period: "mese",
    icon: Crown,
    color: "bg-blue-500",
    features: [
      "SureBets illimitati",
      "Live streaming",
      "ML predictions avanzate",
      "Notifiche real-time",
      "Analytics completi",
      "Kelly Criterion",
      "Dutch matching",
      "Supporto prioritario"
    ]
  },
  enterprise: {
    name: "Enterprise",
    price: "€99.99",
    period: "mese",
    icon: Building,
    color: "bg-purple-500",
    features: [
      "Tutto del piano Pro",
      "API access completo",
      "SDK personalizzati",
      "White-label solution",
      "Dedicated account manager",
      "Custom integrations",
      "Priority support 24/7"
    ]
  }
};

export default function UpgradeModal({ 
  isOpen, 
  onClose, 
  requiredPlan = "pro", 
  feature 
}: UpgradeModalProps) {
  const [selectedPlan, setSelectedPlan] = useState(requiredPlan);
  const [isUpgrading, setIsUpgrading] = useState(false);
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const handleUpgrade = async () => {
    setIsUpgrading(true);
    
    try {
      // Simula il processo di upgrade
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast({
        title: "Upgrade Completato!",
        description: `Benvenuto nel piano ${planFeatures[selectedPlan].name}!`,
      });
      
      onClose();
      
      // Reindirizza alla pagina piani per il checkout reale
      setLocation("/plans");
      
    } catch (error) {
      toast({
        title: "Errore Upgrade",
        description: "Si è verificato un errore durante l'upgrade. Riprova.",
        variant: "destructive",
      });
    } finally {
      setIsUpgrading(false);
    }
  };

  const currentPlan = planFeatures[selectedPlan];
  const PlanIcon = currentPlan.icon;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-center">
            {feature ? `Sblocca ${feature}` : "Scegli il Tuo Piano"}
          </DialogTitle>
          {feature && (
            <p className="text-center text-muted-foreground">
              Questa funzione richiede il piano {planFeatures[requiredPlan].name} o superiore
            </p>
          )}
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">
          {Object.entries(planFeatures).map(([planKey, plan]) => {
            const isSelected = selectedPlan === planKey;
            const isRequired = planKey === requiredPlan;
            const Icon = plan.icon;
            
            return (
              <div
                key={planKey}
                className={`relative p-6 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                  isSelected 
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/20 transform scale-105' 
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
                onClick={() => setSelectedPlan(planKey as typeof selectedPlan)}
              >
                {isRequired && (
                  <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-orange-500">
                    Richiesto
                  </Badge>
                )}
                
                <div className="text-center">
                  <div className={`w-12 h-12 mx-auto mb-4 ${plan.color} rounded-full flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">
                    {plan.price}
                  </div>
                  <div className="text-sm text-muted-foreground mb-4">
                    per {plan.period}
                  </div>
                  
                  <ul className="space-y-2 text-sm">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button variant="outline" onClick={onClose} className="min-w-32">
            Annulla
          </Button>
          <Button 
            onClick={handleUpgrade}
            disabled={isUpgrading}
            className="min-w-32 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
          >
            {isUpgrading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Aggiornamento...
              </>
            ) : (
              <>
                <PlanIcon className="w-4 h-4 mr-2" />
                Upgrade a {currentPlan.name}
              </>
            )}
          </Button>
        </div>

        <div className="text-center text-xs text-muted-foreground mt-4">
          30 giorni di garanzia soddisfatti o rimborsati • Cancella in qualsiasi momento
        </div>
      </DialogContent>
    </Dialog>
  );
}