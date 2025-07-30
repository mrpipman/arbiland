import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Zap, Shield, Globe, BarChart3, Brain, Crown, Check, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Landing() {
  const { t } = useTranslation();

  const handleLogin = (plan?: string) => {
    if (plan) {
      window.location.href = `/api/login?plan=${plan}`;
    } else {
      window.location.href = "/api/login";
    }
  };

  const handlePlanLogin = (plan: string) => () => {
    window.location.href = `/api/login?plan=${plan}`;
  };

  return (
    <div className="min-h-screen bg-[#0B193D]">
      {/* Main Content - Full width without sidebar */}
      <div className="w-full">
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
                  <Button onClick={() => handleLogin()} className="bg-[#00d4aa] hover:bg-[#00c199] text-white">
                    Get Started
                  </Button>
                  <Button onClick={() => handleLogin('admin')} variant="outline" className="border-white/20 text-white hover:bg-white/10">
                    Admin Login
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
                  <Button size="lg" onClick={() => handleLogin()} className="bg-[#00d4aa] hover:bg-[#00c199] text-white w-full sm:w-auto">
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

          {/* Pricing Section */}
          <Card className="bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm mb-6">
            <CardContent className="p-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-white mb-4">
                  Choose Your Plan
                </h2>
                <p className="text-xl text-gray-300">
                  Start with a 7-day free trial, upgrade anytime
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {/* Basics Plan */}
                <Card className="bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm relative">
                  <CardContent className="p-8">
                    <div className="text-center mb-6">
                      <h3 className="text-2xl font-bold text-white mb-2">Basics</h3>
                      <div className="text-4xl font-bold text-[#00d4aa] mb-2">€99</div>
                      <div className="text-gray-300">per month</div>
                      <Badge className="bg-[#00d4aa] text-white mt-2">
                        20% Commission
                      </Badge>
                    </div>
                    
                    <div className="space-y-3 mb-8">
                      <div className="flex items-center space-x-3">
                        <Check className="w-5 h-5 text-[#00d4aa]" />
                        <span className="text-white">50 arbitrage opportunities daily</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Check className="w-5 h-5 text-[#00d4aa]" />
                        <span className="text-white">Live streaming & notifications</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Check className="w-5 h-5 text-[#00d4aa]" />
                        <span className="text-white">Analytics & Kelly Criterion</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Check className="w-5 h-5 text-[#00d4aa]" />
                        <span className="text-white">Dutch matching tools</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Check className="w-5 h-5 text-[#00d4aa]" />
                        <span className="text-white">50 bookmaker access</span>
                      </div>
                    </div>
                    
                    <Button onClick={() => handleLogin('basics')} className="w-full bg-[#00d4aa] hover:bg-[#00c199] text-white">
                      Start Free Trial
                    </Button>
                  </CardContent>
                </Card>

                {/* Standard Plan */}
                <Card className="bg-white/5 border border-[#00d4aa] rounded-lg backdrop-blur-sm relative">
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-[#00d4aa] text-white px-4 py-1">
                      <Crown className="w-4 h-4 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                  <CardContent className="p-8">
                    <div className="text-center mb-6">
                      <h3 className="text-2xl font-bold text-white mb-2">Standard</h3>
                      <div className="text-4xl font-bold text-[#00d4aa] mb-2">€299</div>
                      <div className="text-gray-300">per month</div>
                      <Badge className="bg-[#00d4aa] text-white mt-2">
                        15% Commission
                      </Badge>
                    </div>
                    
                    <div className="space-y-3 mb-8">
                      <div className="flex items-center space-x-3">
                        <Check className="w-5 h-5 text-[#00d4aa]" />
                        <span className="text-white">Unlimited arbitrage opportunities</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Check className="w-5 h-5 text-[#00d4aa]" />
                        <span className="text-white">ML predictions & advanced filters</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Check className="w-5 h-5 text-[#00d4aa]" />
                        <span className="text-white">API access & priority support</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Check className="w-5 h-5 text-[#00d4aa]" />
                        <span className="text-white">Unlimited bookmaker access</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Check className="w-5 h-5 text-[#00d4aa]" />
                        <span className="text-white">All Basics features included</span>
                      </div>
                    </div>
                    
                    <Button onClick={() => handleLogin('standard')} className="w-full bg-[#00d4aa] hover:bg-[#00c199] text-white">
                      Start Free Trial
                    </Button>
                  </CardContent>
                </Card>

                {/* Premium Plan */}
                <Card className="bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm relative">
                  <CardContent className="p-8">
                    <div className="text-center mb-6">
                      <h3 className="text-2xl font-bold text-white mb-2">Premium</h3>
                      <div className="text-4xl font-bold text-[#00d4aa] mb-2">€599</div>
                      <div className="text-gray-300">per month</div>
                      <Badge className="bg-[#00d4aa] text-white mt-2">
                        10% Commission
                      </Badge>
                    </div>
                    
                    <div className="space-y-3 mb-8">
                      <div className="flex items-center space-x-3">
                        <Check className="w-5 h-5 text-[#00d4aa]" />
                        <span className="text-white">Automated bet executor</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Check className="w-5 h-5 text-[#00d4aa]" />
                        <span className="text-white">Strategic dashboard & insights</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Check className="w-5 h-5 text-[#00d4aa]" />
                        <span className="text-white">White-label solutions</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Check className="w-5 h-5 text-[#00d4aa]" />
                        <span className="text-white">Custom integrations</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Check className="w-5 h-5 text-[#00d4aa]" />
                        <span className="text-white">All Standard features included</span>
                      </div>
                    </div>
                    
                    <Button onClick={() => handleLogin('premium')} className="w-full bg-[#00d4aa] hover:bg-[#00c199] text-white">
                      Start Free Trial
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Final CTA Section */}
          <Card className="bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm mb-6">
            <CardContent className="p-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-white mb-4">
                  Ready to Start Your Arbitrage Journey?
                </h2>
                <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                  Join thousands of professional traders who trust ArbiBoard for their arbitrage opportunities. 
                  Start your 7-day free trial today.
                </p>
                
                <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 mb-8">
                  <Button size="lg" onClick={() => handleLogin()} className="bg-[#00d4aa] hover:bg-[#00c199] text-white w-full sm:w-auto">
                    <Sparkles className="w-5 h-5 mr-2" />
                    Start Free Trial Now
                  </Button>
                  <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 w-full sm:w-auto">
                    Schedule Demo
                  </Button>
                </div>
                
                <p className="text-sm text-gray-400">
                  No credit card required • 7-day free trial • Cancel anytime
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}