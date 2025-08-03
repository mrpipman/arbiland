import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Check, Zap, X } from 'lucide-react'

interface PlanUpgradeModalProps {
  isOpen: boolean
  onClose: () => void
  currentPlan: string
  targetPlan: 'standard' | 'premium'
  onUpgrade: (plan: string) => void
}

export function PlanUpgradeModal({ isOpen, onClose, currentPlan, targetPlan, onUpgrade }: PlanUpgradeModalProps) {
  const plans = {
    standard: {
      name: 'Standard',
      price: '€299',
      features: [
        'Everything in Basics',
        'Unlimited opportunities',
        'Advanced analytics (30 days)',
        'ML predictions access',
        'Priority support',
        'Export up to 1,000 rows',
        'Multi-sport analysis'
      ]
    },
    premium: {
      name: 'Premium',
      price: '€499',
      features: [
        'Everything in Standard',
        'Unlimited historical data',
        'Advanced AI predictions',
        'Portfolio intelligence',
        'Risk management suite',
        'Unlimited exports + API',
        'White-label solutions',
        'Dedicated account manager'
      ]
    }
  }

  const selectedPlan = plans[targetPlan]

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#0B193D] border-gray-700 text-white max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl font-bold">Upgrade Required</DialogTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-gray-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <DialogDescription className="text-gray-300">
            Unlock advanced analytics features with {selectedPlan.name}
          </DialogDescription>
        </DialogHeader>

        <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
          <CardHeader className="text-center">
            <Badge className="bg-[#00d4aa] text-black w-fit mx-auto mb-2">
              Most Popular
            </Badge>
            <CardTitle className="text-xl text-white">{selectedPlan.name}</CardTitle>
            <div className="text-3xl font-bold text-[#00d4aa]">
              {selectedPlan.price}<span className="text-lg text-gray-400">/month</span>
            </div>
          </CardHeader>
          
          <CardContent>
            <ul className="space-y-3 mb-6">
              {selectedPlan.features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <Check className="h-5 w-5 text-[#00d4aa] mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300">{feature}</span>
                </li>
              ))}
            </ul>
            
            <div className="space-y-3">
              <Button
                onClick={() => onUpgrade(targetPlan)}
                className="w-full bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90"
              >
                <Zap className="h-4 w-4 mr-2" />
                Start 7-Day Free Trial
              </Button>
              
              <p className="text-center text-xs text-gray-400">
                No credit card required • Cancel anytime
              </p>
            </div>
          </CardContent>
        </Card>
      </DialogContent>
    </Dialog>
  )
}