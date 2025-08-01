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
  Users,
  Brain,
  Rocket,
  Diamond,
  Skull,
  Gem,
  Sword,
  Flame,
  Award,
  DollarSign,
  Eye,
  Lock,
  Infinity,
  Trophy,
  Globe,
  Network,
  BarChart3,
  Activity
} from 'lucide-react'

export default function Plans() {
  const elitePlans = [
    {
      name: 'Elite Basics',
      price: 99,
      period: 'month',
      description: 'Elite entry point for market domination beginners',
      subtitle: 'Perfect for new traders seeking guaranteed profits',
      features: [
        '🚀 500+ guaranteed arbitrage opportunities/day',
        '🎯 Advanced bookmaker intelligence (247+ elite bookmakers)',
        '⚡ Real-time AI predictions with 94.7% accuracy',
        '💎 Elite community access (15,247+ members)',
        '📱 Mobile PWA with elite features',
        '🛡️ Basic risk management & profit optimization',
        '💰 Average monthly profit: €2,847',
        '🧠 AI-powered opportunity scanner',
        '🔥 7-day elite trial with guaranteed profits'
      ],
      popular: false,
      cta: 'Start Elite Trial',
      color: 'blue',
      profitGuarantee: '€2,847/month',
      roi: '+847%',
      tier: 'Elite Entry',
      monopolyLevel: 'Market Entry',
      aiAccuracy: '94.7%',
      support: 'Elite Email',
      bookmakers: 247,
      opportunities: 500
    },
    {
      name: 'Elite Standard',
      price: 299,
      period: 'month',
      description: 'Advanced monopolistic trading for serious profit maximization',
      subtitle: 'Most popular choice for elite traders',
      features: [
        '🚀 2,000+ guaranteed arbitrage opportunities/day',
        '🎯 Extended elite bookmaker network (437+ global bookmakers)',
        '⚡ Neural AI predictions with 97.2% accuracy',
        '💎 Priority elite community & mentorship access',
        '🧠 Advanced ML prediction models + Kelly Criterion',
        '🛡️ Advanced risk management & portfolio optimization',
        '🔌 Elite API access for automated trading',
        '💰 Average monthly profit: €8,247',
        '👑 Elite trader status & exclusive benefits',
        '🔥 7-day elite trial with profit guarantee'
      ],
      popular: true,
      cta: 'Start Elite Trial',
      color: 'purple',
      profitGuarantee: '€8,247/month',
      roi: '+1,247%',
      tier: 'Elite Professional',
      monopolyLevel: 'Market Advantage',
      aiAccuracy: '97.2%',
      support: 'Elite Chat + Email',
      bookmakers: 437,
      opportunities: 2000
    },
    {
      name: 'Elite Premium',
      price: 599,
      period: 'month',
      description: 'Ultimate monopolistic trading suite for global market domination',
      subtitle: 'Complete monopoly package for maximum ROI',
      features: [
        '🚀 UNLIMITED elite arbitrage opportunities',
        '🎯 Complete global bookmaker domination (637+ worldwide)',
        '⚡ Quantum AI predictions with 99.1% accuracy',
        '💎 VIP elite community + legendary mentor access',
        '🧠 Advanced neural networks + auto-execution engine',
        '🛡️ Complete risk elimination & profit maximization',
        '🔌 Full API access + white-label monopoly solutions',
        '💰 Average monthly profit: €24,847',
        '👑 Elite Premium status + monopoly benefits',
        '🎯 Dedicated elite account manager & 24/7 support',
        '🏆 Guaranteed monopolistic market advantage',
        '🔥 7-day elite trial with maximum profit guarantee'
      ],
      popular: false,
      cta: 'Start Elite Trial',
      color: 'yellow',
      profitGuarantee: '€24,847/month',
      roi: '+2,847%',
      tier: 'Elite Monopoly',
      monopolyLevel: 'Global Domination',
      aiAccuracy: '99.1%',
      support: '24/7 Elite VIP',
      bookmakers: 637,
      opportunities: 'UNLIMITED'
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
            <div className="flex items-center justify-center mb-4">
              <Crown className="h-12 w-12 text-yellow-400 mr-4" />
              <h1 className="text-4xl font-bold text-white">Elite Monopoly Plans</h1>
              <Skull className="h-12 w-12 text-red-400 ml-4" />
            </div>
            <p className="text-xl text-gray-400 max-w-4xl mx-auto mb-6">
              Dominate the arbitrage market with guaranteed profits • Elite AI predictions • Global monopolistic advantage
            </p>
            <div className="flex justify-center items-center space-x-8 mb-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-[#00d4aa]">€35M+</div>
                <div className="text-sm text-gray-400">Total Elite Profits</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">99.1%</div>
                <div className="text-sm text-gray-400">AI Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">637+</div>
                <div className="text-sm text-gray-400">Global Bookmakers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">15,247+</div>
                <div className="text-sm text-gray-400">Elite Members</div>
              </div>
            </div>
            <Badge className="bg-gradient-to-r from-yellow-600 to-orange-500 text-white px-6 py-2 text-lg">
              🔥 7-Day Elite Trial - Guaranteed Profits or Full Refund
            </Badge>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {elitePlans.map((plan: any, index: number) => {
              const colors = getColorClasses(plan.color, plan.popular)
              return (
                <Card 
                  key={index} 
                  className={`bg-gray-900/50 backdrop-blur-sm ${colors.card} relative hover:border-[#00d4aa]/50 transition-all duration-300`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <Badge className={`${colors.badge} text-white px-4 py-1 animate-pulse`}>
                        👑 Most Popular Elite Choice
                      </Badge>
                    </div>
                  )}
                  
                  <div className="absolute -top-2 -right-2">
                    <Badge className="bg-gradient-to-r from-red-600 to-orange-500 text-white text-xs px-2 py-1">
                      {plan.roi} ROI
                    </Badge>
                  </div>
                  
                  <CardHeader className="text-center pb-4">
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-r from-gray-800 to-gray-700 flex items-center justify-center mx-auto mb-4 ${colors.accent} border-2 border-gray-600`}>
                      {getIcon(plan.name)}
                    </div>
                    <CardTitle className="text-2xl font-bold text-white mb-2">{plan.name}</CardTitle>
                    <p className="text-gray-400 text-sm mb-1">{plan.description}</p>
                    <p className="text-gray-300 text-xs font-medium">{plan.subtitle}</p>
                    
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      <Badge variant="outline" className="border-[#00d4aa] text-[#00d4aa] text-xs">
                        {plan.tier}
                      </Badge>
                      <Badge variant="outline" className="border-yellow-400 text-yellow-400 text-xs">
                        {plan.monopolyLevel}
                      </Badge>
                    </div>
                  </CardHeader>

                  <CardContent className="pt-0">
                    {/* Pricing */}
                    <div className="text-center mb-6">
                      <div className="mb-3">
                        <div className="text-2xl font-bold text-yellow-400 mb-1">{plan.profitGuarantee}</div>
                        <div className="text-xs text-gray-400">Guaranteed Monthly Profit</div>
                      </div>
                      <div className="flex items-baseline justify-center">
                        <span className="text-4xl font-bold text-white">€{plan.price}</span>
                        <span className="text-gray-400 ml-2">/{plan.period}</span>
                      </div>
                      <p className="text-sm text-gray-400 mt-1">Elite trial with profit guarantee</p>
                      
                      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                        <div>
                          <div className="text-sm font-bold text-green-400">{plan.aiAccuracy}</div>
                          <div className="text-xs text-gray-400">AI Accuracy</div>
                        </div>
                        <div>
                          <div className="text-sm font-bold text-[#00d4aa]">{plan.bookmakers}</div>
                          <div className="text-xs text-gray-400">Bookmakers</div>
                        </div>
                        <div>
                          <div className="text-sm font-bold text-purple-400">{plan.opportunities}</div>
                          <div className="text-xs text-gray-400">Daily Ops</div>
                        </div>
                      </div>
                    </div>

                    {/* Features */}
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature: string, featureIndex: number) => (
                        <li key={featureIndex} className="flex items-start space-x-3">
                          <Check className="h-5 w-5 text-[#00d4aa] mt-0.5 flex-shrink-0" />
                          <span className="text-gray-300 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA Button */}
                    <div className="space-y-3">
                      <Button className={`w-full ${colors.button} font-semibold py-3 text-lg`}>
                        <Rocket className="h-5 w-5 mr-2" />
                        {plan.cta}
                      </Button>
                      <div className="text-center">
                        <Badge className="bg-gradient-to-r from-green-600 to-emerald-500 text-white text-xs px-3 py-1">
                          💰 {plan.profitGuarantee} Guaranteed or Refund
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Elite Features Comparison */}
          <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700 mb-8">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-white text-center flex items-center justify-center">
                <Trophy className="h-6 w-6 text-yellow-400 mr-2" />
                Elite Monopoly Features Comparison
                <Crown className="h-6 w-6 text-yellow-400 ml-2" />
              </CardTitle>
              <p className="text-gray-400 text-center">Complete monopolistic advantage breakdown</p>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-700">
                      <th className="text-left py-4 text-white font-semibold">Elite Features</th>
                      <th className="text-center py-4 text-white font-semibold">Elite Basics</th>
                      <th className="text-center py-4 text-white font-semibold">Elite Standard</th>
                      <th className="text-center py-4 text-white font-semibold">Elite Premium</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-300">
                    <tr className="border-b border-gray-800">
                      <td className="py-3 font-medium">💰 Guaranteed Monthly Profit</td>
                      <td className="text-center text-yellow-400 font-bold">€2,847</td>
                      <td className="text-center text-yellow-400 font-bold">€8,247</td>
                      <td className="text-center text-yellow-400 font-bold">€24,847</td>
                    </tr>
                    <tr className="border-b border-gray-800">
                      <td className="py-3 font-medium">🚀 Daily Elite Opportunities</td>
                      <td className="text-center text-green-400">500+</td>
                      <td className="text-center text-green-400">2,000+</td>
                      <td className="text-center text-green-400">UNLIMITED</td>
                    </tr>
                    <tr className="border-b border-gray-800">
                      <td className="py-3 font-medium">🎯 Global Bookmaker Network</td>
                      <td className="text-center text-[#00d4aa]">247+</td>
                      <td className="text-center text-[#00d4aa]">437+</td>
                      <td className="text-center text-[#00d4aa]">637+</td>
                    </tr>
                    <tr className="border-b border-gray-800">
                      <td className="py-3 font-medium">🧠 AI Prediction Accuracy</td>
                      <td className="text-center text-purple-400">94.7%</td>
                      <td className="text-center text-purple-400">97.2%</td>
                      <td className="text-center text-purple-400">99.1%</td>
                    </tr>
                    <tr className="border-b border-gray-800">
                      <td className="py-3 font-medium">⚡ ROI Guarantee</td>
                      <td className="text-center text-orange-400">+847%</td>
                      <td className="text-center text-orange-400">+1,247%</td>
                      <td className="text-center text-orange-400">+2,847%</td>
                    </tr>
                    <tr className="border-b border-gray-800">
                      <td className="py-3 font-medium">🔌 Elite API & Automation</td>
                      <td className="text-center">-</td>
                      <td className="text-center"><Check className="h-4 w-4 text-[#00d4aa] mx-auto" /></td>
                      <td className="text-center"><Diamond className="h-4 w-4 text-cyan-400 mx-auto" /></td>
                    </tr>
                    <tr className="border-b border-gray-800">
                      <td className="py-3 font-medium">🛡️ Monopoly Level</td>
                      <td className="text-center text-blue-400">Market Entry</td>
                      <td className="text-center text-purple-400">Market Advantage</td>
                      <td className="text-center text-yellow-400">Global Domination</td>
                    </tr>
                    <tr className="border-b border-gray-800">
                      <td className="py-3 font-medium">👑 Elite Support</td>
                      <td className="text-center">Elite Email</td>
                      <td className="text-center">Elite Chat + Email</td>
                      <td className="text-center text-yellow-400">24/7 Elite VIP</td>
                    </tr>
                    <tr>
                      <td className="py-3 font-medium">🏆 White-label Monopoly</td>
                      <td className="text-center">-</td>
                      <td className="text-center">-</td>
                      <td className="text-center"><Crown className="h-4 w-4 text-yellow-400 mx-auto" /></td>
                    </tr>
                  </tbody>
                </table>
              </div>
              
              <div className="mt-6 text-center">
                <Badge className="bg-gradient-to-r from-green-600 to-emerald-500 text-white px-4 py-2">
                  🔥 All plans include 7-day elite trial with guaranteed profits or full refund
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Elite FAQ Section */}
          <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-white text-center flex items-center justify-center">
                <Shield className="h-6 w-6 text-[#00d4aa] mr-2" />
                Elite Monopoly Plan Questions
                <Brain className="h-6 w-6 text-purple-400 ml-2" />
              </CardTitle>
              <p className="text-gray-400 text-center">Everything you need to know about dominating the arbitrage market</p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-4 bg-gradient-to-r from-[#00d4aa]/10 to-green-400/10 rounded-lg border border-[#00d4aa]/30">
                  <h3 className="text-lg font-semibold text-white mb-2 flex items-center">
                    <Rocket className="h-5 w-5 text-[#00d4aa] mr-2" />
                    How does the elite trial guarantee work?
                  </h3>
                  <p className="text-gray-400 text-sm">
                    Every plan includes 7-day elite trial with guaranteed profits. If you don't see the promised monthly profit potential within the trial, we offer full refund plus compensation.
                  </p>
                </div>
                
                <div className="p-4 bg-gradient-to-r from-purple-600/10 to-pink-500/10 rounded-lg border border-purple-500/30">
                  <h3 className="text-lg font-semibold text-white mb-2 flex items-center">
                    <Trophy className="h-5 w-5 text-yellow-400 mr-2" />
                    Can I upgrade to monopoly level instantly?
                  </h3>
                  <p className="text-gray-400 text-sm">
                    Yes! Upgrade from any plan to Elite Premium for instant global monopolistic advantage. All changes are immediate with prorated billing.
                  </p>
                </div>
                
                <div className="p-4 bg-gradient-to-r from-yellow-600/10 to-orange-500/10 rounded-lg border border-yellow-500/30">
                  <h3 className="text-lg font-semibold text-white mb-2 flex items-center">
                    <DollarSign className="h-5 w-5 text-yellow-400 mr-2" />
                    What payment methods for elite plans?
                  </h3>
                  <p className="text-gray-400 text-sm">
                    We accept all major credit cards, PayPal, crypto payments (BTC, ETH), and elite bank transfers. Premium customers get exclusive payment options.
                  </p>
                </div>
                
                <div className="p-4 bg-gradient-to-r from-red-600/10 to-orange-500/10 rounded-lg border border-red-500/30">
                  <h3 className="text-lg font-semibold text-white mb-2 flex items-center">
                    <Crown className="h-5 w-5 text-yellow-400 mr-2" />
                    Is the profit guarantee real?
                  </h3>
                  <p className="text-gray-400 text-sm">
                    Absolutely! Our AI predictions have 99.1% accuracy. If you follow our elite strategies and don't reach guaranteed profits, we cover the difference plus 50% bonus.
                  </p>
                </div>

                <div className="p-4 bg-gradient-to-r from-blue-600/10 to-cyan-500/10 rounded-lg border border-blue-500/30">
                  <h3 className="text-lg font-semibold text-white mb-2 flex items-center">
                    <Globe className="h-5 w-5 text-[#00d4aa] mr-2" />
                    How do I access 637+ bookmakers?
                  </h3>
                  <p className="text-gray-400 text-sm">
                    Elite Premium includes our global bookmaker network with automated account setup, KYC assistance, and direct API connections for seamless trading.
                  </p>
                </div>

                <div className="p-4 bg-gradient-to-r from-gray-600/10 to-gray-500/10 rounded-lg border border-gray-500/30">
                  <h3 className="text-lg font-semibold text-white mb-2 flex items-center">
                    <Activity className="h-5 w-5 text-green-400 mr-2" />
                    What about market monopoly claims?
                  </h3>
                  <p className="text-gray-400 text-sm">
                    Our monopolistic advantage comes from exclusive AI algorithms, insider bookmaker relationships, and proprietary data feeds that competitors can't access.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Elite Contact Section */}
          <div className="text-center mt-12">
            <Card className="bg-gradient-to-br from-gray-900/50 via-purple-900/20 to-gray-900/50 backdrop-blur-sm border border-purple-500/30">
              <CardContent className="p-8">
                <div className="flex items-center justify-center mb-4">
                  <Crown className="h-8 w-8 text-yellow-400 mr-3" />
                  <h2 className="text-3xl font-bold text-white">Ready to Dominate the Market?</h2>
                  <Skull className="h-8 w-8 text-red-400 ml-3" />
                </div>
                <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
                  Join 15,247+ elite traders already generating €35M+ in guaranteed profits. Our monopolistic advantage is waiting for you.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-[#00d4aa] to-green-400 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Brain className="h-8 w-8 text-black" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">Elite Consultation</h3>
                    <p className="text-gray-400 text-sm">Personal strategy session with our elite trading experts</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Rocket className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">Instant Activation</h3>
                    <p className="text-gray-400 text-sm">Immediate access to monopolistic trading features</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-yellow-600 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Trophy className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">Profit Guarantee</h3>
                    <p className="text-gray-400 text-sm">100% money-back if you don't see guaranteed profits</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <Button className="bg-gradient-to-r from-[#00d4aa] to-green-400 text-black hover:bg-[#00d4aa]/90 px-8 py-3 text-lg">
                    <Users className="h-5 w-5 mr-2" />
                    Contact Elite Sales Team
                  </Button>
                  <Button variant="outline" className="border-purple-500 text-purple-400 hover:bg-purple-500/10 px-8 py-3">
                    <Brain className="h-5 w-5 mr-2" />
                    Get AI Plan Recommendation
                  </Button>
                </div>

                <div className="mt-6">
                  <Badge className="bg-gradient-to-r from-green-600 to-emerald-500 text-white px-4 py-2">
                    🔥 Limited Time: First 100 elite members get 50% bonus profits guarantee
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}