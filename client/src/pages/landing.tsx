import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Zap, Shield, Globe, BarChart3, Brain } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Landing() {
  const { t } = useTranslation();

  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0B193D' }}>
      {/* Header */}
      <header className="shadow-oddsjam border-b border-white/10 px-6 py-4" style={{ backgroundColor: '#0B193D' }}>
        <div className="oddsjam-container flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg" style={{ backgroundColor: '#00d4aa' }}>
              <TrendingUp className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-inter font-bold text-white">ArbiBoard</h1>
              <p className="text-sm text-white/70">Beat the Odds</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Badge className="hidden md:flex text-black rounded-lg" style={{ backgroundColor: '#00d4aa' }}>
              <Zap className="w-3 h-3 mr-1" />
              47 Live Opportunities
            </Badge>
            <Button 
              onClick={handleLogin} 
              className="px-6 py-2 rounded-lg font-medium transition-all duration-200 hover:scale-105"
              style={{ backgroundColor: '#00d4aa', color: '#0B193D' }}
            >
              Get Started
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="oddsjam-container py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            Professional Sports Betting
            <span className="block" style={{ color: '#00d4aa' }}>Arbitrage Platform</span>
          </h1>
          <p className="text-xl text-white/80 mb-8 max-w-3xl mx-auto">
            Find guaranteed profit opportunities across 400+ bookmakers with real-time odds monitoring, 
            ML-powered predictions, and advanced trading tools.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 mb-12">
            <Button 
              size="lg" 
              onClick={handleLogin} 
              className="w-full sm:w-auto px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-200 hover:scale-105"
              style={{ backgroundColor: '#00d4aa', color: '#0B193D' }}
            >
              Start Free Trial
            </Button>
            <Button 
              size="lg" 
              className="w-full sm:w-auto px-8 py-3 rounded-lg font-semibold text-lg border-2 transition-all duration-200 hover:scale-105"
              style={{ borderColor: '#00d4aa', color: '#00d4aa', backgroundColor: 'transparent' }}
            >
              Watch Demo
            </Button>
          </div>

          {/* Stats with Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm p-6">
              <div className="text-center">
                <div className="text-3xl font-bold" style={{ color: '#00d4aa' }}>400+</div>
                <div className="text-white">Bookmakers</div>
              </div>
            </Card>
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm p-6">
              <div className="text-center">
                <div className="text-3xl font-bold" style={{ color: '#00d4aa' }}>8.7%</div>
                <div className="text-white">Avg Monthly ROI</div>
              </div>
            </Card>
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm p-6">
              <div className="text-center">
                <div className="text-3xl font-bold" style={{ color: '#00d4aa' }}>50+</div>
                <div className="text-white">Sports Covered</div>
              </div>
            </Card>
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm p-6">
              <div className="text-center">
                <div className="text-3xl font-bold" style={{ color: '#00d4aa' }}>&lt; 100ms</div>
                <div className="text-white">Response Time</div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Login/Signup Section */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-4 text-white">Create an account or sign in</h2>
          <p className="text-white/70 mb-8">Choose your preferred method to get started with ArbiBoard</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-2xl mx-auto">
            {/* Primary Replit Auth Button */}
            <button
              onClick={handleLogin}
              className="w-full flex items-center justify-center space-x-3 px-6 py-4 rounded-lg font-medium text-lg transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent"
              style={{ backgroundColor: '#00d4aa', color: '#0B193D', focusRingColor: '#00d4aa' }}
              aria-label="Sign in with Replit"
            >
              <TrendingUp className="w-5 h-5" />
              <span>Sign in with Replit</span>
            </button>

            {/* Email Signup - Placeholder for future implementation */}
            <button
              className="w-full flex items-center justify-center space-x-3 px-6 py-4 rounded-lg font-medium border-2 transition-all duration-200 hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent"
              style={{ borderColor: '#00d4aa', color: '#00d4aa' }}
              aria-label="Sign up with Email"
              disabled
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              <span>Email Signup</span>
            </button>

            {/* Google - Placeholder */}
            <button
              className="w-full flex items-center justify-center space-x-3 px-6 py-4 rounded-lg font-medium bg-white/5 border border-white/10 text-white/60 transition-all duration-200 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/20"
              aria-label="Sign in with Google"
              disabled
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span>Google</span>
            </button>

            {/* GitHub - Placeholder */}
            <button
              className="w-full flex items-center justify-center space-x-3 px-6 py-4 rounded-lg font-medium bg-white/5 border border-white/10 text-white/60 transition-all duration-200 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/20"
              aria-label="Sign in with GitHub"
              disabled
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              <span>GitHub</span>
            </button>

            {/* Microsoft - Placeholder */}
            <button
              className="w-full flex items-center justify-center space-x-3 px-6 py-4 rounded-lg font-medium bg-white/5 border border-white/10 text-white/60 transition-all duration-200 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/20"
              aria-label="Sign in with Microsoft"
              disabled
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#F25022" d="M1 1h10v10H1z"/>
                <path fill="#00A4EF" d="M13 1h10v10H13z"/>
                <path fill="#7FBA00" d="M1 13h10v10H1z"/>
                <path fill="#FFB900" d="M13 13h10v10H13z"/>
              </svg>
              <span>Microsoft</span>
            </button>

            {/* Phone/SMS - Placeholder */}
            <button
              className="w-full flex items-center justify-center space-x-3 px-6 py-4 rounded-lg font-medium bg-white/5 border border-white/10 text-white/60 transition-all duration-200 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/20"
              aria-label="Sign in with Phone"
              disabled
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
              </svg>
              <span>Phone / SMS</span>
            </button>
          </div>

          <div className="mt-6 text-sm text-white/60">
            <p>Currently available: Replit authentication</p>
            <p>Additional providers coming soon</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">
            Everything You Need for Professional Arbitrage
          </h2>
          <p className="text-xl text-white">
            Advanced tools and analytics to maximize your betting profits
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm p-6">
            <CardContent className="p-0">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 border border-white/10" style={{ backgroundColor: '#00d4aa20' }}>
                <Zap className="w-6 h-6" style={{ color: '#00d4aa' }} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Real-time Opportunities</h3>
              <p className="text-gray-300">
                Monitor 400+ bookmakers simultaneously with sub-second updates and automated opportunity detection.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm p-6">
            <CardContent className="p-0">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 border border-white/10" style={{ backgroundColor: '#00d4aa20' }}>
                <BarChart3 className="w-6 h-6" style={{ color: '#00d4aa' }} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Advanced Analytics</h3>
              <p className="text-gray-300">
                Track performance, ROI, and betting patterns with comprehensive dashboards and reporting tools.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm p-6">
            <CardContent className="p-0">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 border border-white/10" style={{ backgroundColor: '#00d4aa20' }}>
                <Brain className="w-6 h-6" style={{ color: '#00d4aa' }} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">ML Predictions</h3>
              <p className="text-gray-300">
                Get AI-powered probability predictions and value bet classifications for better decision making.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm p-6">
            <CardContent className="p-0">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 border border-white/10" style={{ backgroundColor: '#00d4aa20' }}>
                <Shield className="w-6 h-6" style={{ color: '#00d4aa' }} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Risk Management</h3>
              <p className="text-gray-300">
                Advanced bankroll management, position sizing, and risk assessment tools for safe betting.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm p-6">
            <CardContent className="p-0">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 border border-white/10" style={{ backgroundColor: '#00d4aa20' }}>
                <Globe className="w-6 h-6" style={{ color: '#00d4aa' }} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Global Coverage</h3>
              <p className="text-gray-300">
                Support for multiple regions, currencies, and languages with 24/7 market monitoring.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm p-6">
            <CardContent className="p-0">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 border border-white/10" style={{ backgroundColor: '#00d4aa20' }}>
                <TrendingUp className="w-6 h-6" style={{ color: '#00d4aa' }} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Dutch Matching</h3>
              <p className="text-gray-300">
                Sophisticated Dutch betting calculator with commission handling and optimal stake distribution.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-white py-20" style={{ backgroundColor: '#00d4aa' }}>
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-3xl font-bold mb-4" style={{ color: '#0B193D' }}>
            Ready to Start Making Guaranteed Profits?
          </h2>
          <p className="text-xl mb-8" style={{ color: '#0B193D' }}>
            Join thousands of professional traders using ArbiBoard to generate consistent returns.
          </p>
          <Button 
            size="lg" 
            onClick={handleLogin}
            className="px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-200 hover:scale-105"
            style={{ backgroundColor: '#0B193D', color: '#00d4aa' }}
          >
            Start Your Free Trial
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-white py-12" style={{ backgroundColor: '#0B193D' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#00d4aa' }}>
                  <TrendingUp className="text-white w-5 h-5" />
                </div>
                <span className="text-lg font-bold">ArbiBoard</span>
              </div>
              <p className="text-white/60">
                Professional sports betting arbitrage platform for guaranteed profits.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-3">Platform</h3>
              <ul className="space-y-2 text-white/60">
                <li>Dashboard</li>
                <li>Live Opportunities</li>
                <li>Analytics</li>
                <li>API Documentation</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-3">Support</h3>
              <ul className="space-y-2 text-white/60">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Status Page</li>
                <li>Community</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-3">Company</h3>
              <ul className="space-y-2 text-white/60">
                <li>About</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Blog</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/20 mt-8 pt-8 text-center text-white/60">
            <p>&copy; 2024 ArbiBoard. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
