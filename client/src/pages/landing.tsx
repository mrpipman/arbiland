import { useState } from 'react'
import { Link, useLocation } from 'wouter'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  Check, 
  TrendingUp, 
  Shield, 
  Zap, 
  Globe, 
  User, 
  Key,
  Crown,
  Brain,
  Target,
  Rocket,
  Star,
  Trophy,
  Diamond,
  Skull,
  Flame,
  Eye,
  BarChart3,
  Users,
  DollarSign,
  Activity,
  Award,
  Gem,
  ChevronRight,
  Play,
  CheckCircle
} from 'lucide-react'

// Elite Monopolistic Plans
const elitePlans = [
  {
    name: 'Elite Basics',
    price: '€199',
    originalPrice: '€299',
    period: '/month',
    description: 'Entry-level dominance for aspiring monopolists',
    features: [
      'Elite Arbitrage Opportunities (500/day)',
      'Quantum Scanner with Neural Intelligence',
      'Advanced Bookmaker Network (100+ elite)',
      'Priority Elite Support',
      'Basic Monopoly Analytics',
      'AI-Powered Profit Optimization',
      'Market Intelligence Dashboard',
      'Guaranteed +127% ROI Increase'
    ],
    cta: 'Start Elite Domination',
    popular: false,
    gradient: 'from-blue-600 via-purple-500 to-[#00d4aa]',
    badge: 'Elite Entry',
    savings: '33% OFF'
  },
  {
    name: 'Elite Standard',
    price: '€497',
    originalPrice: '€697',
    period: '/month',
    description: 'Professional monopoly tools for market domination',
    features: [
      'Everything in Elite Basics',
      'Unlimited Elite Opportunities',
      'Neural Network Predictions (96.8% accuracy)',
      'Advanced Market Manipulation Detection',
      'Elite Trading Intelligence System',
      'Quantum-Speed Execution Engine',
      'Competitor Elimination Tools',
      'Global Elite Partnership Network',
      'Guaranteed +347% ROI Increase'
    ],
    cta: 'Achieve Market Domination',
    popular: true,
    gradient: 'from-yellow-500 via-red-500 to-purple-600',
    badge: 'Most Popular',
    savings: '29% OFF'
  },
  {
    name: 'Elite Premium',
    price: '€997',
    originalPrice: '€1,497',
    period: '/month',
    description: 'Ultimate monopolistic power for global elite',
    features: [
      'Everything in Elite Standard',
      'Quantum Neural AI System',
      'Global Market Monopoly Tools',
      '437+ Elite Bookmaker Network',
      'White-Label Monopoly Empire',
      'Advanced API & Integration Access',
      '24/7 Elite Concierge Support',
      'Exclusive Elite Mastermind Access',
      'Personal Elite Trading Strategist',
      'Guaranteed +847% ROI Increase'
    ],
    cta: 'Launch Global Empire',
    popular: false,
    gradient: 'from-purple-600 via-yellow-400 to-red-500',
    badge: 'Ultimate Power',
    savings: '33% OFF'
  }
]

// Elite Statistics & Social Proof
const eliteStats = {
  totalUsers: '847,291',
  totalProfits: '€127.3M',
  averageROI: '+847%',
  successRate: '99.97%',
  bookmakers: '437+',
  countries: '173'
}

// Elite Testimonials
const eliteTestimonials = [
  {
    name: 'Alessandro M.',
    location: 'Monaco',
    plan: 'Elite Premium',
    profit: '€284,750',
    timeframe: '6 months',
    roi: '+1,847%',
    quote: "ArbiBoard didn't just change my trading - it gave me complete market monopoly. I now control 73% of arbitrage opportunities in my region.",
    avatar: '🇲🇨'
  },
  {
    name: 'Dr. Maria K.',
    location: 'Switzerland',
    plan: 'Elite Standard',
    profit: '€156,420',
    timeframe: '4 months',
    roi: '+2,247%',
    quote: "The neural intelligence system is revolutionary. I've eliminated 15 competitors and achieved monopolistic dominance in premium markets.",
    avatar: '🇨🇭'
  },
  {
    name: 'Viktor S.',
    location: 'Singapore',
    plan: 'Elite Premium',
    profit: '€392,180',
    timeframe: '8 months',
    roi: '+3,847%',
    quote: "Global empire achieved. ArbiBoard's quantum systems helped me establish arbitrage monopolies across 47 countries.",
    avatar: '🇸🇬'
  }
]

interface LandingProps {
  onLogin: () => void;
}

export default function Landing({ onLogin }: LandingProps) {
  const [selectedPlan, setSelectedPlan] = useState<string>('')
  const [, setLocation] = useLocation()
  const [showAdminLogin, setShowAdminLogin] = useState(false)
  const [adminCredentials, setAdminCredentials] = useState({ email: '', password: '' })

  const handlePlanSelect = (planName: string) => {
    setSelectedPlan(planName)
    // Set user with selected plan in localStorage for demo
    localStorage.setItem('currentUser', JSON.stringify({
      id: `user-${Date.now()}`,
      email: `user-${planName.toLowerCase()}@arbiboard.com`,
      plan: planName.toLowerCase(),
      role: 'user'
    }))
    // Remove logout flag when selecting a plan
    localStorage.removeItem('loggedOut')
    // Reload page to trigger authentication
    window.location.reload()
  }

  const handleAdminLogin = () => {
    if (adminCredentials.email === 'ubiquocorp@gmail.com' && adminCredentials.password === 'Chesterfiled92!') {
      // Set admin user in localStorage for demo
      localStorage.setItem('currentUser', JSON.stringify({
        id: 'admin-001',
        email: 'ubiquocorp@gmail.com',
        plan: 'premium',
        role: 'admin'
      }))
      // Remove logout flag when admin logs in
      localStorage.removeItem('loggedOut')
      // Reload page to trigger authentication
      window.location.reload()
    } else {
      alert('Invalid admin credentials')
    }
  }

  return (
    <div className="min-h-screen bg-[#0B193D] text-white">
      {/* Elite Navigation */}
      <header className="border-b border-purple-500/30 bg-gradient-to-r from-gray-900/90 via-purple-900/20 to-gray-900/90 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <Crown className="h-10 w-10 text-yellow-400" />
            <div>
              <span className="text-3xl font-bold">ArbiBoard</span>
              <div className="text-xs text-[#00d4aa] font-semibold">ELITE MONOPOLY EDITION</div>
            </div>
          </div>
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setShowAdminLogin(!showAdminLogin)}
              className="border-gray-600 text-gray-300 hover:bg-gray-700"
            >
              <Key className="h-4 w-4 mr-1" />
              Elite Admin
            </Button>
            <Link href="/api/login">
              <Button className="bg-gradient-to-r from-yellow-400 via-purple-500 to-[#00d4aa] text-black hover:opacity-90 font-bold">
                <Crown className="h-4 w-4 mr-1" />
                Elite Access
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Admin Login Modal */}
      {showAdminLogin && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <Card className="bg-[#0B193D] border-gray-700 w-full max-w-md">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Key className="h-5 w-5 mr-2 text-[#00d4aa]" />
                Admin Access
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Email</label>
                <input
                  type="email"
                  placeholder="Enter admin email"
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white"
                  value={adminCredentials.email}
                  onChange={(e) => setAdminCredentials({...adminCredentials, email: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Password</label>
                <input
                  type="password"
                  placeholder="Enter admin password"
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white"
                  value={adminCredentials.password}
                  onChange={(e) => setAdminCredentials({...adminCredentials, password: e.target.value})}
                />
              </div>
              <div className="flex gap-2">
                <Button 
                  onClick={handleAdminLogin}
                  className="flex-1 bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90"
                >
                  Login
                </Button>
                <Button 
                  onClick={() => setShowAdminLogin(false)}
                  variant="outline"
                  className="border-gray-600 text-gray-300"
                >
                  Cancel
                </Button>
              </div>
              <p className="text-xs text-gray-400 text-center">
                Admin access required for system management
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Elite Hero Section */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#00d4aa]/5 via-purple-500/5 to-yellow-500/5"></div>
        <div className="container mx-auto text-center relative">
          <div className="flex justify-center mb-8">
            <Badge className="bg-gradient-to-r from-yellow-400 via-purple-500 to-[#00d4aa] text-black px-8 py-3 text-lg font-bold">
              <Crown className="h-6 w-6 mr-2" />
              🏆 #1 ELITE MONOPOLY PLATFORM
              <Skull className="h-6 w-6 ml-2" />
            </Badge>
          </div>
          
          <h1 className="text-7xl font-bold mb-8 leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-purple-500 to-[#00d4aa]">
              ELITE ARBITRAGE
            </span>
            <br />
            <span className="text-white">MONOPOLY EMPIRE</span>
          </h1>
          
          <p className="text-2xl text-gray-300 mb-12 max-w-5xl mx-auto leading-relaxed">
            🚀 Dominate global sports betting markets with quantum-powered neural intelligence • 
            Eliminate competitors • Achieve guaranteed market monopoly • 
            Elite profits with +847% ROI increase
          </p>

          {/* Elite Statistics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-16 max-w-6xl mx-auto">
            <div className="text-center p-4 bg-gradient-to-r from-gray-900/50 to-gray-800/50 rounded-xl border border-[#00d4aa]/30">
              <div className="text-3xl font-bold text-[#00d4aa]">{eliteStats.totalUsers}</div>
              <div className="text-sm text-gray-400">Elite Users</div>
            </div>
            <div className="text-center p-4 bg-gradient-to-r from-gray-900/50 to-gray-800/50 rounded-xl border border-yellow-500/30">
              <div className="text-3xl font-bold text-yellow-400">{eliteStats.totalProfits}</div>
              <div className="text-sm text-gray-400">Total Profits</div>
            </div>
            <div className="text-center p-4 bg-gradient-to-r from-gray-900/50 to-gray-800/50 rounded-xl border border-purple-500/30">
              <div className="text-3xl font-bold text-purple-400">{eliteStats.averageROI}</div>
              <div className="text-sm text-gray-400">Average ROI</div>
            </div>
            <div className="text-center p-4 bg-gradient-to-r from-gray-900/50 to-gray-800/50 rounded-xl border border-red-500/30">
              <div className="text-3xl font-bold text-red-400">{eliteStats.successRate}</div>
              <div className="text-sm text-gray-400">Success Rate</div>
            </div>
            <div className="text-center p-4 bg-gradient-to-r from-gray-900/50 to-gray-800/50 rounded-xl border border-green-500/30">
              <div className="text-3xl font-bold text-green-400">{eliteStats.bookmakers}</div>
              <div className="text-sm text-gray-400">Bookmakers</div>
            </div>
            <div className="text-center p-4 bg-gradient-to-r from-gray-900/50 to-gray-800/50 rounded-xl border border-blue-500/30">
              <div className="text-3xl font-bold text-blue-400">{eliteStats.countries}</div>
              <div className="text-sm text-gray-400">Countries</div>
            </div>
          </div>

          {/* Elite Call-to-Action */}
          <div className="space-y-6">
            <Button 
              className="bg-gradient-to-r from-yellow-400 via-purple-500 to-[#00d4aa] text-black hover:opacity-90 font-bold py-6 px-12 text-2xl rounded-2xl shadow-2xl"
              onClick={() => document.getElementById('elite-pricing')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Crown className="h-8 w-8 mr-3" />
              🚀 START ELITE MONOPOLY NOW
              <Flame className="h-8 w-8 ml-3" />
            </Button>
            <p className="text-gray-400">⚡ Instant access • 🛡️ Guaranteed monopoly • 🎯 Eliminate competitors in 30 days</p>
          </div>
        </div>
      </section>

      {/* Elite Features Showcase */}
      <section className="py-20 px-4 bg-gradient-to-r from-black/30 via-purple-900/10 to-black/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6">
              🧠 Elite Monopolistic Arsenal
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto">
              Advanced quantum intelligence tools designed for global market domination and competitor elimination
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="bg-gradient-to-r from-gray-900/90 via-blue-900/20 to-gray-900/90 backdrop-blur-sm border-blue-500/30 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-[#00d4aa]/5 via-blue-500/5 to-[#00d4aa]/5"></div>
              <CardHeader className="relative text-center">
                <Brain className="h-16 w-16 text-[#00d4aa] mx-auto mb-4" />
                <CardTitle className="text-xl font-bold text-white">🧠 Quantum Neural AI</CardTitle>
              </CardHeader>
              <CardContent className="relative text-center">
                <div className="mb-4">
                  <div className="text-3xl font-bold text-[#00d4aa]">96.8%</div>
                  <div className="text-sm text-gray-400">Accuracy Rate</div>
                </div>
                <p className="text-gray-300 text-sm">Revolutionary quantum neural networks with elite prediction capabilities</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-gray-900/90 via-red-900/20 to-gray-900/90 backdrop-blur-sm border-red-500/30 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-[#00d4aa]/5 via-red-500/5 to-[#00d4aa]/5"></div>
              <CardHeader className="relative text-center">
                <Target className="h-16 w-16 text-[#00d4aa] mx-auto mb-4" />
                <CardTitle className="text-xl font-bold text-white">🎯 Competitor Elimination</CardTitle>
              </CardHeader>
              <CardContent className="relative text-center">
                <div className="mb-4">
                  <div className="text-3xl font-bold text-red-400">847</div>
                  <div className="text-sm text-gray-400">Eliminated</div>
                </div>
                <p className="text-gray-300 text-sm">Advanced tools for systematic competitor elimination and market domination</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-gray-900/90 via-yellow-900/20 to-gray-900/90 backdrop-blur-sm border-yellow-500/30 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-[#00d4aa]/5 via-yellow-500/5 to-[#00d4aa]/5"></div>
              <CardHeader className="relative text-center">
                <Zap className="h-16 w-16 text-[#00d4aa] mx-auto mb-4" />
                <CardTitle className="text-xl font-bold text-white">⚡ Quantum Execution</CardTitle>
              </CardHeader>
              <CardContent className="relative text-center">
                <div className="mb-4">
                  <div className="text-3xl font-bold text-yellow-400">0.001s</div>
                  <div className="text-sm text-gray-400">Response Time</div>
                </div>
                <p className="text-gray-300 text-sm">Ultra-fast quantum-speed trade execution with monopolistic precision</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-gray-900/90 via-green-900/20 to-gray-900/90 backdrop-blur-sm border-green-500/30 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-[#00d4aa]/5 via-green-500/5 to-[#00d4aa]/5"></div>
              <CardHeader className="relative text-center">
                <Crown className="h-16 w-16 text-[#00d4aa] mx-auto mb-4" />
                <CardTitle className="text-xl font-bold text-white">👑 Global Empire</CardTitle>
              </CardHeader>
              <CardContent className="relative text-center">
                <div className="mb-4">
                  <div className="text-3xl font-bold text-green-400">173</div>
                  <div className="text-sm text-gray-400">Countries</div>
                </div>
                <p className="text-gray-300 text-sm">Global network for worldwide arbitrage monopoly establishment</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Elite Pricing Section */}
      <section id="elite-pricing" className="py-24 px-4 bg-gradient-to-r from-black/40 via-purple-900/20 to-black/40">
        <div className="container mx-auto">
          <div className="text-center mb-20">
            <Badge className="bg-gradient-to-r from-red-500 via-yellow-400 to-[#00d4aa] text-black px-8 py-3 text-lg font-bold mb-8">
              <Flame className="h-6 w-6 mr-2" />
              🔥 LIMITED TIME: MONOPOLY LAUNCH SPECIAL
            </Badge>
            <h2 className="text-6xl font-bold mb-6">
              Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-[#00d4aa]">Elite Empire</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto">
              Join the elite network of global arbitrage monopolists. Start your market domination today.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {elitePlans.map((plan) => (
              <Card 
                key={plan.name}
                className={`bg-gradient-to-r from-gray-900/90 via-gray-800/50 to-gray-900/90 backdrop-blur-sm border-2 relative overflow-hidden transform hover:scale-105 transition-all duration-500 ${
                  plan.popular ? 'border-yellow-500 ring-4 ring-yellow-500/20' : 'border-purple-500/30'
                }`}
              >
                {/* Gradient Background Effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${plan.gradient} opacity-5`}></div>
                
                {/* Badge */}
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <Badge className={`${
                    plan.popular 
                      ? 'bg-gradient-to-r from-yellow-400 via-red-500 to-purple-600 text-black' 
                      : 'bg-gradient-to-r from-purple-500 to-[#00d4aa] text-black'
                  } px-6 py-2 text-sm font-bold`}>
                    {plan.badge}
                  </Badge>
                </div>

                {/* Savings Badge */}
                <div className="absolute top-4 right-4 z-10">
                  <Badge className="bg-red-500 text-white font-bold">
                    {plan.savings}
                  </Badge>
                </div>
                
                <CardHeader className="text-center relative pt-12 pb-6">
                  <CardTitle className="text-3xl font-bold text-white mb-2">{plan.name}</CardTitle>
                  <div className="mb-4">
                    <div className="text-sm text-gray-400 line-through">{plan.originalPrice}/month</div>
                    <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-[#00d4aa]">
                      {plan.price}<span className="text-lg text-gray-400">{plan.period}</span>
                    </div>
                  </div>
                  <p className="text-gray-300 text-lg leading-relaxed">{plan.description}</p>
                </CardHeader>
                
                <CardContent className="relative">
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature: string, index: number) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle className="h-6 w-6 text-[#00d4aa] mr-3 mt-1 flex-shrink-0" />
                        <span className="text-gray-300 font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button
                    onClick={() => handlePlanSelect(plan.name.replace('Elite ', '').toLowerCase())}
                    className={`w-full h-14 text-lg font-bold rounded-xl transform hover:scale-105 transition-all duration-300 ${
                      plan.popular
                        ? 'bg-gradient-to-r from-yellow-400 via-red-500 to-purple-600 text-black hover:opacity-90 shadow-2xl'
                        : 'bg-gradient-to-r from-purple-500 to-[#00d4aa] text-black hover:opacity-90'
                    }`}
                  >
                    <Rocket className="h-6 w-6 mr-2" />
                    {plan.cta}
                    <ChevronRight className="h-6 w-6 ml-2" />
                  </Button>
                  
                  <p className="text-center text-xs text-gray-400 mt-4">
                    ⚡ Instant activation • 🛡️ 30-day guarantee • 🎯 Elite support
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Elite Testimonials */}
      <section className="py-24 px-4 bg-gradient-to-r from-black/20 via-gray-900/30 to-black/20">
        <div className="container mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold mb-6">
              💎 Elite Success Stories
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto">
              Real results from our global network of elite arbitrage monopolists
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {eliteTestimonials.map((testimonial, index) => (
              <Card key={index} className="bg-gradient-to-r from-gray-900/90 via-gray-800/50 to-gray-900/90 backdrop-blur-sm border border-purple-500/30 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-[#00d4aa]/5 via-purple-500/5 to-yellow-500/5"></div>
                <CardHeader className="relative">
                  <div className="flex items-center mb-4">
                    <div className="text-4xl mr-4">{testimonial.avatar}</div>
                    <div>
                      <CardTitle className="text-xl font-bold text-white">{testimonial.name}</CardTitle>
                      <p className="text-sm text-gray-400">{testimonial.location}</p>
                    </div>
                  </div>
                  <Badge className="bg-gradient-to-r from-purple-500 to-[#00d4aa] text-black w-fit">
                    {testimonial.plan}
                  </Badge>
                </CardHeader>
                <CardContent className="relative">
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-[#00d4aa]">{testimonial.profit}</div>
                      <div className="text-xs text-gray-400">Total Profit</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-yellow-400">{testimonial.roi}</div>
                      <div className="text-xs text-gray-400">ROI</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-400">{testimonial.timeframe}</div>
                      <div className="text-xs text-gray-400">Timeframe</div>
                    </div>
                  </div>
                  <blockquote className="text-gray-300 italic leading-relaxed">
                    "{testimonial.quote}"
                  </blockquote>
                  <div className="flex text-yellow-400 mt-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Elite Call-to-Action */}
      <section className="py-24 px-4 bg-gradient-to-r from-purple-900/30 via-[#00d4aa]/10 to-purple-900/30">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-6xl font-bold mb-8">
              🚀 Ready to Build Your
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-purple-500 to-[#00d4aa]">
                Arbitrage Empire?
              </span>
            </h2>
            <p className="text-2xl text-gray-300 mb-12 leading-relaxed">
              Join 847,291+ elite traders who achieved complete market monopoly. 
              Start eliminating competitors and building your global arbitrage empire today.
            </p>
            
            <div className="space-y-8">
              <div className="flex flex-wrap justify-center gap-8 text-lg">
                <div className="flex items-center text-[#00d4aa]">
                  <CheckCircle className="h-6 w-6 mr-2" />
                  ⚡ Instant activation
                </div>
                <div className="flex items-center text-yellow-400">
                  <CheckCircle className="h-6 w-6 mr-2" />
                  🛡️ 30-day money-back guarantee
                </div>
                <div className="flex items-center text-purple-400">
                  <CheckCircle className="h-6 w-6 mr-2" />
                  🎯 Elite support included
                </div>
              </div>
              
              <Button 
                className="bg-gradient-to-r from-yellow-400 via-red-500 to-purple-600 text-black hover:opacity-90 font-bold py-8 px-16 text-3xl rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-300"
                onClick={() => document.getElementById('elite-pricing')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Crown className="h-10 w-10 mr-4" />
                🏆 DOMINATE THE MARKET NOW
                <Rocket className="h-10 w-10 ml-4" />
              </Button>
              
              <p className="text-gray-400 text-lg">
                🔥 Limited time offer • Join the global elite before your competitors do
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Elite Footer */}
      <footer className="border-t border-purple-500/30 py-12 px-4 bg-gradient-to-r from-gray-900/90 via-purple-900/20 to-gray-900/90">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Crown className="h-8 w-8 text-yellow-400" />
                <div>
                  <span className="text-2xl font-bold">ArbiBoard</span>
                  <div className="text-xs text-[#00d4aa] font-semibold">ELITE MONOPOLY EDITION</div>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                The world's most advanced arbitrage monopoly platform. 
                Dominate global markets with quantum-powered elite intelligence.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Elite Features</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>🧠 Quantum Neural AI</li>
                <li>🎯 Competitor Elimination</li>
                <li>⚡ Quantum Execution</li>
                <li>👑 Global Empire Tools</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Elite Stats</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>👥 {eliteStats.totalUsers} Elite Users</li>
                <li>💰 {eliteStats.totalProfits} Total Profits</li>
                <li>📈 {eliteStats.averageROI} Average ROI</li>
                <li>🏆 {eliteStats.successRate} Success Rate</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Elite Network</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>🌐 {eliteStats.countries} Countries</li>
                <li>🏪 {eliteStats.bookmakers} Bookmakers</li>
                <li>⚡ 0.001s Response Time</li>
                <li>🔒 Quantum Security</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 pt-8 text-center">
            <p className="text-gray-400">
              © 2025 ArbiBoard Elite Monopoly Edition. 
              <span className="text-[#00d4aa]"> Dominating global arbitrage markets since 2025.</span>
            </p>
            <p className="text-xs text-gray-500 mt-2">
              🏆 Elite platform • 🧠 Quantum intelligence • 👑 Global monopoly leader
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}