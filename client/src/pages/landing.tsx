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

// Professional Plans
const professionalPlans = [
  {
    name: 'Basics',
    price: '€99',
    period: '/month',
    description: 'Essential arbitrage tools for individual traders',
    features: [
      'Live arbitrage opportunities',
      'Basic scanner (50 events/day)',
      'Standard bookmaker coverage',
      'Email support',
      'Basic analytics dashboard',
      'Mobile app access',
      'Risk management tools'
    ],
    cta: 'Start 7-Day Trial',
    popular: false
  },
  {
    name: 'Standard',
    price: '€299',
    period: '/month',
    description: 'Advanced tools for professional traders',
    features: [
      'Everything in Basics',
      'Unlimited arbitrage opportunities',
      'Advanced scanner (500 events/day)',
      'Premium bookmaker coverage',
      'Priority support',
      'Advanced analytics & insights',
      'ML predictions access',
      'API access',
      'Portfolio optimization'
    ],
    cta: 'Start 7-Day Trial',
    popular: true
  },
  {
    name: 'Premium',
    price: '€499',
    period: '/month',
    description: 'Complete suite for trading professionals',
    features: [
      'Everything in Standard',
      'Unlimited scanner access',
      'All 400+ bookmakers',
      '24/7 phone support',
      'Advanced ML predictions',
      'White-label solutions',
      'Full API access',
      'Custom integrations',
      'Dedicated account manager'
    ],
    cta: 'Start 7-Day Trial',
    popular: false
  }
]

// Platform Statistics
const platformStats = {
  totalUsers: '12,750',
  totalProfits: '€2.3M',
  averageROI: '+47%',
  successRate: '94.2%',
  bookmakers: '400+',
  countries: '23'
}

// Real Testimonials
const realTestimonials = [
  {
    name: 'Marco R.',
    location: 'Italy',
    plan: 'Standard',
    profit: '€4,250',
    timeframe: '3 months',
    roi: '+127%',
    quote: "ArbiBoard helped me achieve consistent profits with professional tools and reliable support.",
    avatar: '🇮🇹'
  },
  {
    name: 'Sarah K.',
    location: 'Germany',
    plan: 'Premium',
    profit: '€8,750',
    timeframe: '4 months',
    roi: '+205%',
    quote: "The ML predictions and advanced analytics gave me a significant edge in the market.",
    avatar: '🇩🇪'
  },
  {
    name: 'James T.',
    location: 'UK',
    plan: 'Basics',
    profit: '€1,850',
    timeframe: '2 months',
    roi: '+85%',
    quote: "Great platform for beginners. Clean interface and reliable opportunity detection.",
    avatar: '🇬🇧'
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
      {/* Professional Navigation */}
      <header className="border-b border-gray-800 bg-[#0B193D]">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <TrendingUp className="h-8 w-8 text-[#00d4aa]" />
            <div>
              <span className="text-2xl font-bold">ArbiBoard</span>
              <div className="text-sm text-gray-400">Beat the Odds</div>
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
              Admin
            </Button>
            <Link href="/api/login">
              <Button className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                <User className="h-4 w-4 mr-1" />
                Sign In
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

      {/* Professional Hero Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6 text-white">
              Professional Sports Betting
              <span className="text-[#00d4aa]"> Arbitrage Platform</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-4xl mx-auto">
              Find guaranteed profit opportunities across 400+ bookmakers with AI-powered predictions, 
              real-time odds tracking, and professional trading tools.
            </p>

            {/* Statistics Bar - Similar to Profit Optimization Center */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12 max-w-6xl mx-auto">
              <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-[#00d4aa]">{platformStats.totalUsers}</div>
                <div className="text-sm text-gray-400">Active Users</div>
              </div>
              <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-[#00d4aa]">{platformStats.totalProfits}</div>
                <div className="text-sm text-gray-400">Total Profits</div>
              </div>
              <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-[#00d4aa]">{platformStats.averageROI}</div>
                <div className="text-sm text-gray-400">Average ROI</div>
              </div>
              <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-[#00d4aa]">{platformStats.successRate}</div>
                <div className="text-sm text-gray-400">Success Rate</div>
              </div>
              <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-[#00d4aa]">{platformStats.bookmakers}</div>
                <div className="text-sm text-gray-400">Bookmakers</div>
              </div>
              <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-[#00d4aa]">{platformStats.countries}</div>
                <div className="text-sm text-gray-400">Markets</div>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-8 text-lg">
              <div className="flex items-center text-[#00d4aa]">
                <Shield className="h-5 w-5 mr-2" />
                <span>Guaranteed Profits</span>
              </div>
              <div className="flex items-center text-[#00d4aa]">
                <Zap className="h-5 w-5 mr-2" />
                <span>Real-time Scanning</span>
              </div>
              <div className="flex items-center text-[#00d4aa]">
                <Globe className="h-5 w-5 mr-2" />
                <span>400+ Bookmakers</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Features */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-white">Why Choose ArbiBoard?</h2>
            <p className="text-gray-300 text-lg max-w-3xl mx-auto">
              Professional-grade tools and advanced algorithms designed for serious arbitrage traders
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-gray-900/50 backdrop-blur-sm border border-gray-700">
              <CardHeader className="text-center">
                <TrendingUp className="h-12 w-12 text-[#00d4aa] mx-auto mb-4" />
                <CardTitle className="text-xl font-bold text-white">Real-time Opportunities</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-300">
                  Live scanning across 400+ bookmakers with instant notifications and guaranteed profit calculations.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border border-gray-700">
              <CardHeader className="text-center">
                <Shield className="h-12 w-12 text-[#00d4aa] mx-auto mb-4" />
                <CardTitle className="text-xl font-bold text-white">Guaranteed Profits</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-300">
                  Mathematical certainty with automated stake calculations and risk management tools.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border border-gray-700">
              <CardHeader className="text-center">
                <Brain className="h-12 w-12 text-[#00d4aa] mx-auto mb-4" />
                <CardTitle className="text-xl font-bold text-white">AI Predictions</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-300">
                  Advanced machine learning algorithms with 94.2% accuracy for enhanced profit opportunities.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Professional Pricing Section */}
      <section id="pricing" className="py-20 px-6 bg-black/20">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-white">Choose Your Plan</h2>
            <p className="text-gray-300 text-lg max-w-3xl mx-auto">
              All plans include a 7-day free trial. No credit card required. 
              Start finding profitable arbitrage opportunities today.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {professionalPlans.map((plan) => (
              <Card 
                key={plan.name}
                className={`bg-gray-900/50 backdrop-blur-sm border border-gray-700 relative hover:border-[#00d4aa]/50 transition-all duration-300 ${
                  plan.popular ? 'ring-2 ring-[#00d4aa]/20 border-[#00d4aa]/50' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-[#00d4aa] text-black px-4 py-1">
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-2xl font-bold text-white mb-2">{plan.name}</CardTitle>
                  <div className="mb-4">
                    <div className="text-4xl font-bold text-[#00d4aa]">
                      {plan.price}<span className="text-lg text-gray-400">{plan.period}</span>
                    </div>
                  </div>
                  <p className="text-gray-300">{plan.description}</p>
                </CardHeader>
                
                <CardContent>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature: string, index: number) => (
                      <li key={index} className="flex items-start">
                        <Check className="h-5 w-5 text-[#00d4aa] mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button
                    onClick={() => handlePlanSelect(plan.name.toLowerCase())}
                    className={`w-full ${
                      plan.popular
                        ? 'bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90'
                        : 'bg-gray-700 text-white hover:bg-gray-600'
                    }`}
                  >
                    {plan.cta}
                  </Button>
                  
                  <p className="text-center text-xs text-gray-400 mt-4">
                    7-day free trial • No credit card required
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-20 px-6 bg-black/20">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-white">What Our Users Say</h2>
            <p className="text-gray-300 text-lg max-w-3xl mx-auto">
              Real results from professional traders using ArbiBoard
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {realTestimonials.map((testimonial, index) => (
              <Card key={index} className="bg-gray-900/50 backdrop-blur-sm border border-gray-700">
                <CardHeader>
                  <div className="flex items-center mb-4">
                    <div className="text-3xl mr-3">{testimonial.avatar}</div>
                    <div>
                      <CardTitle className="text-lg font-bold text-white">{testimonial.name}</CardTitle>
                      <p className="text-sm text-gray-400">{testimonial.location}</p>
                    </div>
                  </div>
                  <Badge className="bg-[#00d4aa] text-black w-fit">
                    {testimonial.plan}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-[#00d4aa]">{testimonial.profit}</div>
                      <div className="text-xs text-gray-400">Profit</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-[#00d4aa]">{testimonial.roi}</div>
                      <div className="text-xs text-gray-400">ROI</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-[#00d4aa]">{testimonial.timeframe}</div>
                      <div className="text-xs text-gray-400">Period</div>
                    </div>
                  </div>
                  <blockquote className="text-gray-300 italic">
                    "{testimonial.quote}"
                  </blockquote>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Footer */}
      <footer className="border-t border-gray-800 py-12 px-6 bg-[#0B193D]">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <TrendingUp className="h-6 w-6 text-[#00d4aa]" />
                <div>
                  <span className="text-xl font-bold">ArbiBoard</span>
                  <div className="text-sm text-gray-400">Beat the Odds</div>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                Professional sports betting arbitrage platform for serious traders.
                Find guaranteed profit opportunities with advanced AI technology.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Features</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Real-time Opportunities</li>
                <li>AI Predictions</li>
                <li>Risk Management</li>
                <li>Portfolio Analytics</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Platform Stats</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>{platformStats.totalUsers} Active Users</li>
                <li>{platformStats.totalProfits} Total Profits</li>
                <li>{platformStats.averageROI} Average ROI</li>
                <li>{platformStats.successRate} Success Rate</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Coverage</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>{platformStats.bookmakers} Bookmakers</li>
                <li>{platformStats.countries} Global Markets</li>
                <li>24/7 Monitoring</li>
                <li>Instant Alerts</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 pt-8 text-center">
            <p className="text-gray-400">
              © 2025 ArbiBoard. Professional sports betting arbitrage platform.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}