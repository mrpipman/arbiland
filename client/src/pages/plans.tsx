import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Check, Crown, Star, Zap } from 'lucide-react'

const plans = [
  {
    name: 'Basics',
    price: '€99',
    icon: Zap,
    description: 'Essential arbitrage tools',
    features: [
      'Live arbitrage opportunities',
      'Basic scanner (50 events/day)',
      'Standard bookmaker coverage',
      'Email support',
      'Basic analytics'
    ]
  },
  {
    name: 'Standard',
    price: '€299',
    icon: Star,
    description: 'Advanced professional tools',
    popular: true,
    features: [
      'Unlimited opportunities',
      'Advanced scanner (500 events/day)',
      'Premium bookmaker coverage',
      'Priority support',
      'Advanced analytics',
      'ML predictions access'
    ]
  },
  {
    name: 'Premium',
    price: '€599',
    icon: Crown,
    description: 'Complete professional suite',
    features: [
      'Everything in Standard',
      'Unlimited scanner access',
      'All 400+ bookmakers',
      '24/7 phone support',
      'Advanced ML predictions',
      'API access',
      'White-label solutions'
    ]
  }
]

export default function Plans() {
  return (
    <div className="min-h-screen bg-[#0B193D] text-white">
      <GlobalSidebar />
      
      <div className="pl-64">
        <div className="p-8">
          <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700 mb-8">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-white text-center">
                Choose Your Plan
              </CardTitle>
              <p className="text-gray-400 text-center">
                All plans include a 7-day free trial
              </p>
            </CardHeader>
          </Card>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan) => {
              const IconComponent = plan.icon
              return (
                <Card 
                  key={plan.name}
                  className={`bg-gray-900/50 backdrop-blur-sm border-gray-700 relative ${
                    plan.popular ? 'ring-2 ring-[#00d4aa]' : ''
                  }`}
                >
                  {plan.popular && (
                    <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-[#00d4aa] text-black">
                      Most Popular
                    </Badge>
                  )}
                  <CardHeader className="text-center">
                    <div className="mx-auto w-16 h-16 bg-[#00d4aa]/10 rounded-full flex items-center justify-center mb-4">
                      <IconComponent className="h-8 w-8 text-[#00d4aa]" />
                    </div>
                    <CardTitle className="text-2xl font-bold text-white">{plan.name}</CardTitle>
                    <div className="text-4xl font-bold text-[#00d4aa] mb-2">
                      {plan.price}<span className="text-lg text-gray-400">/month</span>
                    </div>
                    <p className="text-gray-300">{plan.description}</p>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start">
                          <Check className="h-5 w-5 text-[#00d4aa] mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-300">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      className={`w-full ${
                        plan.popular
                          ? 'bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90'
                          : 'bg-gray-700 text-white hover:bg-gray-600'
                      }`}
                    >
                      Start Free Trial
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}