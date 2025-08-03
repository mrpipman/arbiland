import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Lock, Zap } from 'lucide-react'
import { ReactNode, useState } from 'react'

interface TierRestrictedCardProps {
  children: ReactNode
  title: string
  requiredPlan: 'standard' | 'premium'
  currentPlan: string
  isLocked: boolean
  onUpgrade?: () => void
  className?: string
}

export function TierRestrictedCard({ 
  children, 
  title, 
  requiredPlan, 
  currentPlan, 
  isLocked, 
  onUpgrade,
  className = "" 
}: TierRestrictedCardProps) {
  const [showUpgrade, setShowUpgrade] = useState(false)

  const planColors = {
    standard: 'bg-blue-600',
    premium: 'bg-purple-600'
  }

  const planPrices = {
    standard: '€299',
    premium: '€499'
  }

  if (isLocked) {
    return (
      <Card className={`bg-gray-900/30 backdrop-blur-sm border-gray-700 relative overflow-hidden ${className}`}>
        <div className="absolute inset-0 bg-gray-900/80 backdrop-blur-sm flex items-center justify-center z-10">
          <div className="text-center p-6">
            <Lock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
            <p className="text-gray-300 mb-4">
              Upgrade to {requiredPlan.charAt(0).toUpperCase() + requiredPlan.slice(1)} to unlock this feature
            </p>
            <Badge className={`${planColors[requiredPlan]} text-white mb-4`}>
              {requiredPlan.toUpperCase()} - {planPrices[requiredPlan]}/month
            </Badge>
            <div className="space-y-2">
              <Button 
                onClick={onUpgrade}
                className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90 w-full"
              >
                <Zap className="h-4 w-4 mr-2" />
                Upgrade Now
              </Button>
              <p className="text-xs text-gray-400">7-day free trial</p>
            </div>
          </div>
        </div>
        <div className="blur-sm opacity-50">
          {children}
        </div>
      </Card>
    )
  }

  return (
    <Card className={`bg-gray-900/50 backdrop-blur-sm border-gray-700 ${className}`}>
      {children}
    </Card>
  )
}