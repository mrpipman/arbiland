import { useState } from 'react'
import { Link, useLocation } from 'wouter'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Check, TrendingUp, Shield, Zap, Globe, User, Key } from 'lucide-react'

const plans = [
  {
    name: 'Basics',
    price: '€99',
    period: '/month',
    description: 'Essential arbitrage tools for individual bettors',
    features: [
      'Live arbitrage opportunities',
      'Basic scanner (50 events/day)',
      'Standard bookmaker coverage',
      'Email support',
      'Basic analytics dashboard'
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
      'Unlimited arbitrage opportunities',
      'Advanced scanner (500 events/day)',
      'Premium bookmaker coverage',
      'Priority support',
      'Advanced analytics & insights',
      'ML predictions access',
      'Risk management tools'
    ],
    cta: 'Start 7-Day Trial',
    popular: true
  },
  {
    name: 'Premium',
    price: '€599',
    period: '/month',
    description: 'Complete suite for trading professionals',
    features: [
      'Everything in Standard',
      'Unlimited scanner access',
      'All 400+ bookmakers',
      '24/7 phone support',
      'Advanced ML predictions',
      'White-label solutions',
      'API access',
      'Custom integrations'
    ],
    cta: 'Start 7-Day Trial',
    popular: false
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
      {/* Navigation */}
      <header className="border-b border-gray-800">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <TrendingUp className="h-8 w-8 text-[#00d4aa]" />
            <span className="text-2xl font-bold">ArbiBoard</span>
          </div>
          <div className="flex gap-2">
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
              <Button variant="outline" className="border-[#00d4aa] text-[#00d4aa] hover:bg-[#00d4aa] hover:text-black">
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

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">
            Professional Sports Betting
            <span className="text-[#00d4aa]"> Arbitrage Platform</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Find guaranteed profit opportunities across 400+ bookmakers with AI-powered predictions, 
            real-time odds tracking, and professional trading tools.
          </p>
          <div className="flex flex-wrap justify-center gap-6 mb-12">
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
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4 bg-black/20">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Choose Your Plan</h2>
            <p className="text-gray-300 text-lg">
              All plans include a 7-day free trial. No credit card required.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan) => (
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
                  <CardTitle className="text-2xl font-bold text-white">{plan.name}</CardTitle>
                  <div className="text-4xl font-bold text-[#00d4aa] mb-2">
                    {plan.price}<span className="text-lg text-gray-400">{plan.period}</span>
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
                    onClick={() => handlePlanSelect(plan.name)}
                    className={`w-full ${
                      plan.popular
                        ? 'bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90'
                        : 'bg-gray-700 text-white hover:bg-gray-600'
                    }`}
                  >
                    {plan.cta}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose ArbiBoard?</h2>
            <p className="text-gray-300 text-lg">Professional-grade tools for serious arbitrage traders</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-[#00d4aa]/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-[#00d4aa]" />
              </div>
              <h3 className="text-xl font-bold mb-2">Real-time Opportunities</h3>
              <p className="text-gray-300">
                Live scanning across 400+ bookmakers with instant notifications
              </p>
            </div>

            <div className="text-center">
              <div className="bg-[#00d4aa]/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-[#00d4aa]" />
              </div>
              <h3 className="text-xl font-bold mb-2">Guaranteed Profits</h3>
              <p className="text-gray-300">
                Mathematical certainty with automated stake calculations
              </p>
            </div>

            <div className="text-center">
              <div className="bg-[#00d4aa]/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-[#00d4aa]" />
              </div>
              <h3 className="text-xl font-bold mb-2">Lightning Fast</h3>
              <p className="text-gray-300">
                Sub-second opportunity detection with instant alerts
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <TrendingUp className="h-6 w-6 text-[#00d4aa]" />
            <span className="text-xl font-bold">ArbiBoard</span>
          </div>
          <p className="text-gray-400">
            © 2025 ArbiBoard. Professional sports betting arbitrage platform.
          </p>
        </div>
      </footer>
    </div>
  )
}