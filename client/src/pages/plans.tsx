import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Crown, 
  Check, 
  Star, 
  Zap,
  Shield,
  TrendingUp,
  Target,
  Users
} from 'lucide-react'

export default function Plans() {
  const plans = [
    {
      name: 'Basics',
      price: 99,
      period: 'month',
      description: 'Perfect for getting started with arbitrage trading',
      features: [
        'Up to 50 arbitrage opportunities/day',
        'Basic bookmaker coverage (100+)',
        'Email support',
        'Standard analytics',
        'Mobile app access',
        '7-day free trial'
      ],
      popular: false,
      cta: 'Start 7-Day Trial',
      color: 'blue'
    },
    {
      name: 'Standard',
      price: 299,
      period: 'month',
      description: 'Advanced features for serious traders',
      features: [
        'Up to 200 arbitrage opportunities/day',
        'Extended bookmaker coverage (300+)',
        'Priority email + chat support',
        'Advanced analytics & reporting',
        'ML prediction models',
        'Risk management tools',
        'API access (basic)',
        '7-day free trial'
      ],
      popular: true,
      cta: 'Start 7-Day Trial',
      color: 'purple'
    },
    {
      name: 'Premium',
      price: 599,
      period: 'month',
      description: 'Complete professional trading suite',
      features: [
        'Unlimited arbitrage opportunities',
        'All 400+ bookmakers',
        '24/7 phone support',
        'Advanced ML predictions',
        'White-label solutions',
        'Full API access',
        'Custom integrations',
        'Dedicated account manager',
        '7-day free trial'
      ],
      popular: false,
      cta: 'Start 7-Day Trial',
      color: 'yellow'
    }
  ]

  const getColorClasses = (color: string, isPopular: boolean) => {
    const colors = {
      blue: {
        card: isPopular ? 'border-blue-500 ring-2 ring-blue-500/20' : 'border-gray-700',
        button: 'bg-blue-600 hover:bg-blue-700',
        badge: 'bg-blue-600',
        accent: 'text-blue-500'
      },
      purple: {
        card: isPopular ? 'border-[#00d4aa] ring-2 ring-[#00d4aa]/20' : 'border-gray-700',
        button: 'bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90',
        badge: 'bg-[#00d4aa] text-black',
        accent: 'text-[#00d4aa]'
      },
      yellow: {
        card: isPopular ? 'border-yellow-500 ring-2 ring-yellow-500/20' : 'border-gray-700',
        button: 'bg-yellow-600 hover:bg-yellow-700',
        badge: 'bg-yellow-600',
        accent: 'text-yellow-500'
      }
    }
    return colors[color as keyof typeof colors]
  }

  const getIcon = (planName: string) => {
    switch (planName) {
      case 'Basics': return <Target className="h-6 w-6" />
      case 'Standard': return <TrendingUp className="h-6 w-6" />
      case 'Premium': return <Crown className="h-6 w-6" />
      default: return <Star className="h-6 w-6" />
    }
  }

  return (
    <div className="min-h-screen bg-[#0B193D] text-white">
      <GlobalSidebar />
      
      <div className="pl-64">
        <div className="p-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-white mb-4">Choose Your Plan</h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Start with a 7-day free trial on any plan. Upgrade or downgrade anytime.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {plans.map((plan, index) => {
              const colors = getColorClasses(plan.color, plan.popular)
              return (
                <Card 
                  key={index} 
                  className={`bg-gray-900/50 backdrop-blur-sm ${colors.card} relative hover:border-[#00d4aa]/50 transition-all duration-300`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <Badge className={`${colors.badge} text-white px-4 py-1`}>
                        Most Popular
                      </Badge>
                    </div>
                  )}
                  
                  <CardHeader className="text-center pb-4">
                    <div className={`w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center mx-auto mb-4 ${colors.accent}`}>
                      {getIcon(plan.name)}
                    </div>
                    <CardTitle className="text-2xl font-bold text-white">{plan.name}</CardTitle>
                    <p className="text-gray-400 text-sm">{plan.description}</p>
                  </CardHeader>

                  <CardContent className="pt-0">
                    {/* Pricing */}
                    <div className="text-center mb-6">
                      <div className="flex items-baseline justify-center">
                        <span className="text-4xl font-bold text-white">€{plan.price}</span>
                        <span className="text-gray-400 ml-2">/{plan.period}</span>
                      </div>
                      <p className="text-sm text-gray-400 mt-1">7-day free trial included</p>
                    </div>

                    {/* Features */}
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start space-x-3">
                          <Check className="h-5 w-5 text-[#00d4aa] mt-0.5 flex-shrink-0" />
                          <span className="text-gray-300 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA Button */}
                    <Button className={`w-full ${colors.button} font-semibold py-3`}>
                      {plan.cta}
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Features Comparison */}
          <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700 mb-8">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-white text-center">Feature Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-700">
                      <th className="text-left py-4 text-white font-semibold">Features</th>
                      <th className="text-center py-4 text-white font-semibold">Basics</th>
                      <th className="text-center py-4 text-white font-semibold">Standard</th>
                      <th className="text-center py-4 text-white font-semibold">Premium</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-300">
                    <tr className="border-b border-gray-800">
                      <td className="py-3">Daily Opportunities</td>
                      <td className="text-center">50</td>
                      <td className="text-center">200</td>
                      <td className="text-center">Unlimited</td>
                    </tr>
                    <tr className="border-b border-gray-800">
                      <td className="py-3">Bookmaker Coverage</td>
                      <td className="text-center">100+</td>
                      <td className="text-center">300+</td>
                      <td className="text-center">400+</td>
                    </tr>
                    <tr className="border-b border-gray-800">
                      <td className="py-3">ML Predictions</td>
                      <td className="text-center">-</td>
                      <td className="text-center"><Check className="h-4 w-4 text-[#00d4aa] mx-auto" /></td>
                      <td className="text-center"><Check className="h-4 w-4 text-[#00d4aa] mx-auto" /></td>
                    </tr>
                    <tr className="border-b border-gray-800">
                      <td className="py-3">API Access</td>
                      <td className="text-center">-</td>
                      <td className="text-center">Basic</td>
                      <td className="text-center">Full</td>
                    </tr>
                    <tr className="border-b border-gray-800">
                      <td className="py-3">Support</td>
                      <td className="text-center">Email</td>
                      <td className="text-center">Email + Chat</td>
                      <td className="text-center">24/7 Phone</td>
                    </tr>
                    <tr>
                      <td className="py-3">White-label Solutions</td>
                      <td className="text-center">-</td>
                      <td className="text-center">-</td>
                      <td className="text-center"><Check className="h-4 w-4 text-[#00d4aa] mx-auto" /></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* FAQ Section */}
          <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-white text-center">Frequently Asked Questions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">How does the free trial work?</h3>
                  <p className="text-gray-400 text-sm">
                    All plans include a 7-day free trial with full access to features. No credit card required to start.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Can I change plans anytime?</h3>
                  <p className="text-gray-400 text-sm">
                    Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">What payment methods do you accept?</h3>
                  <p className="text-gray-400 text-sm">
                    We accept all major credit cards, PayPal, and bank transfers for annual plans.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Do you offer refunds?</h3>
                  <p className="text-gray-400 text-sm">
                    Yes, we offer a 30-day money-back guarantee on all paid subscriptions.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Section */}
          <div className="text-center mt-12">
            <h2 className="text-2xl font-bold text-white mb-4">Need Help Choosing?</h2>
            <p className="text-gray-400 mb-6">
              Our team is here to help you find the perfect plan for your trading needs.
            </p>
            <Button className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90 px-8 py-3">
              Contact Sales
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}