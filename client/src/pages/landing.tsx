import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Zap, Mail } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Landing() {
  const { t } = useTranslation();

  const handleLogin = () => {
    window.location.href = "/auth";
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
              onClick={handleLogin}
              size="lg"
              className="px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300 hover:scale-105 shadow-lg"
              style={{ backgroundColor: '#00d4aa', color: '#0B193D' }}
            >
              Start Trading Now
            </Button>
            <Button 
              onClick={handleLogin}
              variant="outline"
              size="lg"
              className="px-8 py-4 text-lg border-2 border-white/20 text-white hover:bg-white/10 rounded-xl transition-all duration-300"
            >
              View Live Opportunities
            </Button>
          </div>

          {/* Quick Auth Options */}
          <div className="max-w-lg mx-auto mb-16">
            <div className="bg-[#00d4aa]/10 border border-[#00d4aa]/30 rounded-lg p-4 mb-4">
              <p className="text-[#00d4aa] text-center mb-2 font-medium">Quick Demo Access</p>
              <p className="text-white/70 text-center text-sm mb-3">
                Try instantly: <span className="text-[#00d4aa] font-mono">demo@arbiboard.com</span> / <span className="text-[#00d4aa] font-mono">demo123</span>
              </p>
              <Button
                onClick={() => window.location.href = "/auth"}
                className="w-full bg-[#00d4aa] text-[#0B193D] hover:bg-[#00d4aa]/90 transition-all duration-200"
              >
                Try Demo Now
              </Button>
            </div>
            <div className="flex justify-center space-x-4">
              <Button
                onClick={() => window.location.href = "/auth"}
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10"
              >
                Create Account
              </Button>
              <Button
                onClick={() => window.location.href = "/auth"}
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10"
              >
                Sign In
              </Button>
            </div>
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

      {/* Features Section */}
      <section className="py-20">
        <div className="oddsjam-container">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">
              Why Choose ArbiBoard?
            </h2>
            <p className="text-xl text-white/70">
              Professional tools for serious traders
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center" style={{ backgroundColor: '#00d4aa' }}>
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Real-Time Monitoring</h3>
              <p className="text-white/70">Live odds from 400+ bookmakers updated every second</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center" style={{ backgroundColor: '#00d4aa' }}>
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Instant Alerts</h3>
              <p className="text-white/70">Get notified the moment profitable opportunities appear</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center" style={{ backgroundColor: '#00d4aa' }}>
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Advanced Analytics</h3>
              <p className="text-white/70">ML-powered predictions and comprehensive reporting</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10">
        <div className="oddsjam-container text-center">
          <p className="text-white/60">
            &copy; 2025 ArbiBoard. Professional Sports Betting Arbitrage Platform.
          </p>
        </div>
      </footer>
    </div>
  );
}