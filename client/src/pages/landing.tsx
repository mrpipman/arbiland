import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Zap, Shield, Globe, BarChart3, Brain } from "lucide-react";
import { useTranslation } from "react-i18next";
import { GlobalSidebar } from "@/components/GlobalSidebar";

export default function Landing() {
  const { t } = useTranslation();

  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen bg-[#0B193D] flex">
      {/* Sidebar */}
      <GlobalSidebar />
      
      {/* Main Content */}
      <div className="flex-1 ml-64">
        {/* Header Card - Separated from sidebar like other pages */}
        <div className="p-6">
          <Card className="bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm mb-6">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-[#00d4aa] rounded-xl flex items-center justify-center shadow-lg">
                    <TrendingUp className="text-white w-7 h-7" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-white">ArbiBoard</h1>
                    <p className="text-gray-300">Beat the Odds - Professional Arbitrage Platform</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <Badge className="bg-[#00d4aa] text-white rounded-lg">
                    <Zap className="w-3 h-3 mr-1" />
                    47 Live Opportunities
                  </Badge>
                  <Button onClick={handleLogin} className="bg-[#00d4aa] hover:bg-[#00c199] text-white">
                    Get Started
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Hero Section */}
          <Card className="bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm mb-6">
            <CardContent className="p-8">
              <div className="text-center">
                <h2 className="text-4xl font-bold text-white mb-6">
                  Professional Sports Betting
                  <span className="text-[#00d4aa] block">Arbitrage Platform</span>
                </h2>
                <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
                  Find guaranteed profit opportunities across 400+ bookmakers with real-time odds monitoring, 
                  ML-powered predictions, and advanced trading tools.
                </p>
                
                <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 mb-12">
                  <Button size="lg" onClick={handleLogin} className="bg-[#00d4aa] hover:bg-[#00c199] text-white w-full sm:w-auto">
                    Start Free Trial
                  </Button>
                  <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 w-full sm:w-auto">
                    Watch Demo
                  </Button>
                </div>

                {/* Stats with Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <Card className="bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm">
                    <CardContent className="p-6 text-center">
                      <div className="text-3xl font-bold text-[#00d4aa]">400+</div>
                      <div className="text-white">Bookmakers</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm">
                    <CardContent className="p-6 text-center">
                      <div className="text-3xl font-bold text-[#00d4aa]">8.7%</div>
                      <div className="text-white">Avg Monthly ROI</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm">
                    <CardContent className="p-6 text-center">
                      <div className="text-3xl font-bold text-[#00d4aa]">50+</div>
                      <div className="text-white">Sports Covered</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm">
                    <CardContent className="p-6 text-center">
                      <div className="text-3xl font-bold text-[#00d4aa]">&lt; 100ms</div>
                      <div className="text-white">Response Time</div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Features Section */}
          <Card className="bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm mb-6">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-white mb-4">
                  Everything You Need for Professional Arbitrage
                </h2>
                <p className="text-xl text-gray-300">
                  Advanced tools and analytics to maximize your betting profits
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-[#00d4aa]/20 rounded-lg flex items-center justify-center mb-4 border border-white/10">
                      <Zap className="w-6 h-6 text-[#00d4aa]" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">Real-time Opportunities</h3>
                    <p className="text-gray-300">
                      Monitor 400+ bookmakers simultaneously with sub-second updates and automated opportunity detection.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-[#00d4aa]/20 rounded-lg flex items-center justify-center mb-4 border border-white/10">
                      <BarChart3 className="w-6 h-6 text-[#00d4aa]" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">Advanced Analytics</h3>
                    <p className="text-gray-300">
                      Track performance, ROI, and betting patterns with comprehensive dashboards and reporting tools.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-[#00d4aa]/20 rounded-lg flex items-center justify-center mb-4 border border-white/10">
                      <Brain className="w-6 h-6 text-[#00d4aa]" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">ML Predictions</h3>
                    <p className="text-gray-300">
                      Get AI-powered probability predictions and value bet classifications for better decision making.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-[#00d4aa]/20 rounded-lg flex items-center justify-center mb-4 border border-white/10">
                      <Shield className="w-6 h-6 text-[#00d4aa]" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">Risk Management</h3>
                    <p className="text-gray-300">
                      Advanced bankroll management, position sizing, and risk assessment tools for safe betting.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-[#00d4aa]/20 rounded-lg flex items-center justify-center mb-4 border border-white/10">
                      <Globe className="w-6 h-6 text-[#00d4aa]" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">Global Coverage</h3>
                    <p className="text-gray-300">
                      Support for multiple regions, currencies, and languages with 24/7 market monitoring.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-[#00d4aa]/20 rounded-lg flex items-center justify-center mb-4 border border-white/10">
                      <TrendingUp className="w-6 h-6 text-[#00d4aa]" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">Dutch Matching</h3>
                    <p className="text-gray-300">
                      Sophisticated Dutch betting calculator with commission handling and optimal stake distribution.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* CTA Section */}
          <Card className="bg-[#00d4aa] border border-white/10 rounded-lg">
            <CardContent className="p-8 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">
                Ready to Start Making Guaranteed Profits?
              </h2>
              <p className="text-xl text-white/90 mb-8">
                Join thousands of professional traders using ArbiBoard to generate consistent returns.
              </p>
              <Button 
                size="lg" 
                onClick={handleLogin}
                className="bg-white text-[#00d4aa] hover:bg-gray-100"
              >
                Start Your Free Trial
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <Card className="bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm m-6">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-8 h-8 bg-[#00d4aa] rounded-lg flex items-center justify-center">
                    <TrendingUp className="text-white w-5 h-5" />
                  </div>
                  <span className="text-lg font-bold text-white">ArbiBoard</span>
                </div>
                <p className="text-gray-300">
                  Professional sports betting arbitrage platform for guaranteed profits.
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold mb-3 text-white">Platform</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>Dashboard</li>
                  <li>Live Opportunities</li>
                  <li>Analytics</li>
                  <li>API Documentation</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold mb-3 text-white">Support</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>Help Center</li>
                  <li>Contact Us</li>
                  <li>Status Page</li>
                  <li>Community</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold mb-3 text-white">Company</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>About</li>
                  <li>Privacy Policy</li>
                  <li>Terms of Service</li>
                  <li>Blog</li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-white/10 mt-8 pt-8 text-center text-gray-300">
              <p>&copy; 2024 ArbiBoard. All rights reserved.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
