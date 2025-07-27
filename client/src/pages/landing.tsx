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
    <div className="min-h-screen bg-oddsjam-primary">
      {/* Header */}
      <header className="bg-oddsjam-secondary shadow-oddsjam border-b border-oddsjam-surface px-6 py-4">
        <div className="oddsjam-container flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-oddsjam-accent rounded-xl flex items-center justify-center shadow-oddsjam">
              <TrendingUp className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-inter font-bold text-oddsjam-text-primary">ArbiBoard</h1>
              <p className="text-sm text-oddsjam-text-muted">Professional Arbitrage Platform</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Badge className="hidden md:flex bg-oddsjam-warning text-black rounded-lg">
              <Zap className="w-3 h-3 mr-1" />
              47 Live Opportunities
            </Badge>
            <Button onClick={handleLogin} className="oddsjam-button">
              Get Started
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="oddsjam-container py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-oddsjam-text-primary mb-6">
            Professional Sports Betting
            <span className="oddsjam-text-gradient block">Arbitrage Platform</span>
          </h1>
          <p className="text-xl text-oddsjam-text-secondary mb-8 max-w-3xl mx-auto">
            Find guaranteed profit opportunities across 400+ bookmakers with real-time odds monitoring, 
            ML-powered predictions, and advanced trading tools.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 mb-12">
            <Button size="lg" onClick={handleLogin} className="oddsjam-button w-full sm:w-auto">
              Start Free Trial
            </Button>
            <Button size="lg" className="oddsjam-button-secondary w-full sm:w-auto">
              Watch Demo
            </Button>
          </div>

          {/* Stats with Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm p-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-oddsjam-accent">400+</div>
                <div className="text-white">Bookmakers</div>
              </div>
            </Card>
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm p-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-oddsjam-accent">8.7%</div>
                <div className="text-white">Avg Monthly ROI</div>
              </div>
            </Card>
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm p-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-oddsjam-accent">50+</div>
                <div className="text-white">Sports Covered</div>
              </div>
            </Card>
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm p-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-oddsjam-accent">&lt; 100ms</div>
                <div className="text-white">Response Time</div>
              </div>
            </Card>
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
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4 border border-white/10">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Real-time Opportunities</h3>
              <p className="text-gray-300">
                Monitor 400+ bookmakers simultaneously with sub-second updates and automated opportunity detection.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm p-6">
            <CardContent className="p-0">
              <div className="w-12 h-12 bg-green-400/20 rounded-lg flex items-center justify-center mb-4 border border-white/10">
                <BarChart3 className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Advanced Analytics</h3>
              <p className="text-gray-300">
                Track performance, ROI, and betting patterns with comprehensive dashboards and reporting tools.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm p-6">
            <CardContent className="p-0">
              <div className="w-12 h-12 bg-yellow-400/20 rounded-lg flex items-center justify-center mb-4 border border-white/10">
                <Brain className="w-6 h-6 text-yellow-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">ML Predictions</h3>
              <p className="text-gray-300">
                Get AI-powered probability predictions and value bet classifications for better decision making.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm p-6">
            <CardContent className="p-0">
              <div className="w-12 h-12 bg-purple-400/20 rounded-lg flex items-center justify-center mb-4 border border-white/10">
                <Shield className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Risk Management</h3>
              <p className="text-gray-300">
                Advanced bankroll management, position sizing, and risk assessment tools for safe betting.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm p-6">
            <CardContent className="p-0">
              <div className="w-12 h-12 bg-blue-400/20 rounded-lg flex items-center justify-center mb-4 border border-white/10">
                <Globe className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Global Coverage</h3>
              <p className="text-gray-300">
                Support for multiple regions, currencies, and languages with 24/7 market monitoring.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm p-6">
            <CardContent className="p-0">
              <div className="w-12 h-12 bg-red-400/20 rounded-lg flex items-center justify-center mb-4 border border-white/10">
                <TrendingUp className="w-6 h-6 text-red-400" />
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
      <section className="bg-primary-600 text-white py-20">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Start Making Guaranteed Profits?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Join thousands of professional traders using ArbiBoard to generate consistent returns.
          </p>
          <Button 
            size="lg" 
            variant="secondary" 
            onClick={handleLogin}
            className="bg-white text-primary-600 hover:bg-gray-50"
          >
            Start Your Free Trial
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                  <TrendingUp className="text-white w-5 h-5" />
                </div>
                <span className="text-lg font-bold">ArbiBoard</span>
              </div>
              <p className="text-gray-400">
                Professional sports betting arbitrage platform for guaranteed profits.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-3">Platform</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Dashboard</li>
                <li>Live Opportunities</li>
                <li>Analytics</li>
                <li>API Documentation</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-3">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Status Page</li>
                <li>Community</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-3">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li>About</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Blog</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 ArbiBoard. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
