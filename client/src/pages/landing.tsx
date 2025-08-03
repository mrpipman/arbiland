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
    description: 'Perfect for beginners',
    features: [
      'Live opportunities',
      'Basic scanner',
      'Email support',
      'Mobile access'
    ],
    cta: 'Start Free Trial',
    popular: false
  },
  {
    name: 'Standard',
    price: '€299',
    period: '/month',
    description: 'Most popular choice',
    features: [
      'Everything in Basics',
      'Unlimited opportunities',
      'Priority support',
      'Advanced analytics',
      'API access'
    ],
    cta: 'Start Free Trial',
    popular: true
  },
  {
    name: 'Premium',
    price: '€499',
    period: '/month',
    description: 'For professionals',
    features: [
      'Everything in Standard',
      'All 400+ bookmakers',
      '24/7 phone support',
      'White-label solutions',
      'Account manager'
    ],
    cta: 'Start Free Trial',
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
    quote: "Reliable platform with consistent profit opportunities.",
    avatar: '🇮🇹'
  },
  {
    name: 'Sarah K.',
    location: 'Germany',
    plan: 'Premium',
    profit: '€8,750',
    quote: "Professional tools and excellent customer support.",
    avatar: '🇩🇪'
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
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Real-time arbitrage opportunities with guaranteed profits. Start your 7-day free trial today.
            </p>

            {/* Key Statistics - Focused */}
            <div className="grid grid-cols-3 gap-8 mb-12 max-w-3xl mx-auto">
              <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6 text-center">
                <div className="text-3xl font-bold text-[#00d4aa]">{platformStats.totalProfits}</div>
                <div className="text-sm text-gray-400">Today's Profit</div>
              </div>
              <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6 text-center">
                <div className="text-3xl font-bold text-[#00d4aa]">23</div>
                <div className="text-sm text-gray-400">Live Opportunities</div>
              </div>
              <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6 text-center">
                <div className="text-3xl font-bold text-[#00d4aa]">{platformStats.successRate}</div>
                <div className="text-sm text-gray-400">Success Rate</div>
              </div>
            </div>

            <div className="flex justify-center">
              <Button 
                className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90 py-3 px-8 text-lg font-semibold rounded-lg"
                onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Start Free Trial
              </Button>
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

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <TrendingUp className="h-12 w-12 text-[#00d4aa] mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Live Opportunities</h3>
              <p className="text-gray-300">Real-time scanning across 400+ bookmakers</p>
            </div>

            <div className="text-center">
              <Shield className="h-12 w-12 text-[#00d4aa] mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Guaranteed Returns</h3>
              <p className="text-gray-300">Mathematical certainty with risk management</p>
            </div>

            <div className="text-center">
              <Brain className="h-12 w-12 text-[#00d4aa] mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">AI Predictions</h3>
              <p className="text-gray-300">94.2% accuracy for profit optimization</p>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Pricing Section */}
      <section id="pricing" className="py-20 px-6 bg-black/20">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-white">Start Your Free Trial</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              7 days free, then choose your plan. No credit card required.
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
                    7 days free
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

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {realTestimonials.map((testimonial, index) => (
              <Card key={index} className="bg-gray-900/50 backdrop-blur-sm border border-gray-700">
                <CardContent className="pt-6">
                  <div className="flex items-center mb-4">
                    <div className="text-2xl mr-3">{testimonial.avatar}</div>
                    <div>
                      <div className="font-bold text-white">{testimonial.name}</div>
                      <div className="text-sm text-gray-400">{testimonial.location} • {testimonial.plan}</div>
                    </div>
                    <div className="ml-auto text-right">
                      <div className="text-lg font-bold text-[#00d4aa]">{testimonial.profit}</div>
                      <div className="text-xs text-gray-400">Profit</div>
                    </div>
                  </div>
                  <p className="text-gray-300 italic">"{testimonial.quote}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="border-t border-gray-800 py-8 px-6 bg-[#0B193D]">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <TrendingUp className="h-6 w-6 text-[#00d4aa]" />
            <span className="text-xl font-bold">ArbiBoard</span>
          </div>
          <p className="text-gray-400 text-sm">
            © 2025 ArbiBoard. Professional arbitrage trading platform.
          </p>
        </div>
      </footer>
    </div>
  )
}