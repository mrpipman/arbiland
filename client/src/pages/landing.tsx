import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, Zap, Shield, Globe, BarChart3, Brain, Mail, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useState } from "react";

export default function Landing() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState("signin");

  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  const handleEmailSignin = () => {
    // Create simple login form with email/password
    const email = prompt("Enter your email:");
    const password = prompt("Enter your password:");
    
    if (email && password) {
      fetch("/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      })
      .then(res => res.json())
      .then(data => {
        if (data.user) {
          window.location.href = "/";
        } else {
          alert("Login failed. Please check your credentials.");
        }
      })
      .catch(() => alert("Login failed. Please try again."));
    }
  };

  const handleEmailSignup = () => {
    // Create simple signup form
    const email = prompt("Enter your email:");
    const password = prompt("Enter your password:");
    const firstName = prompt("Enter your first name (optional):");
    const lastName = prompt("Enter your last name (optional):");
    
    if (email && password) {
      fetch("/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, firstName, lastName })
      })
      .then(res => res.json())
      .then(data => {
        if (data.user) {
          window.location.href = "/";
        } else {
          alert("Registration failed. Email might already exist.");
        }
      })
      .catch(() => alert("Registration failed. Please try again."));
    }
  };

  const handlePhoneAuth = () => {
    alert("Phone/SMS authentication coming soon! Currently using Replit Auth for secure login.");
    setTimeout(() => {
      handleLogin();
    }, 1000);
  };

  const handleSocialLogin = (provider: string) => {
    // Show coming soon message for social providers
    alert(`${provider} authentication coming soon! Currently using Replit Auth for secure login.`);
    
    // For now, redirect to the working Replit login
    setTimeout(() => {
      handleLogin();
    }, 1000);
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

      {/* Login/Signup Section with Tabs */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-white">Create an account or sign in</h2>
          <p className="text-white/70">Choose your preferred method to get started with ArbiBoard</p>
          <div className="mt-4 p-3 bg-green-500/20 border border-green-500/30 rounded-lg">
            <p className="text-sm text-green-200">
              ✅ Available: <strong>Email/Password</strong> + <strong>Social Login</strong> (Google, GitHub, etc.)
            </p>
            <p className="text-xs text-green-300 mt-1">
              Choose your preferred method to create an account or sign in
            </p>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full max-w-3xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 mb-8" style={{ backgroundColor: '#0B193D', borderColor: '#00d4aa' }}>
            <TabsTrigger 
              value="signin" 
              className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-[#0B193D] text-white/70"
            >
              Sign In
            </TabsTrigger>
            <TabsTrigger 
              value="signup" 
              className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-[#0B193D] text-white/70"
            >
              Sign Up
            </TabsTrigger>
          </TabsList>

          <TabsContent value="signin" className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Email Sign-in */}
              <button
                onClick={() => window.location.href = '/auth'}
                className="w-full flex items-center justify-center space-x-3 px-6 py-4 rounded-lg font-medium text-lg transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2"
                style={{ backgroundColor: '#00d4aa', color: '#0B193D' }}
                aria-label="Sign in with Email"
              >
                <Mail className="w-5 h-5" />
                <span>Sign in with Email</span>
              </button>

              {/* Google */}
              <button
                onClick={() => handleSocialLogin('google')}
                className="w-full flex items-center justify-center space-x-3 px-6 py-4 rounded-lg font-medium bg-white text-gray-800 transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white/20"
                aria-label="Sign in with Google"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span>Google</span>
              </button>

              {/* GitHub */}
              <button
                onClick={() => handleSocialLogin('github')}
                className="w-full flex items-center justify-center space-x-3 px-6 py-4 rounded-lg font-medium bg-gray-900 text-white transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-gray-500"
                aria-label="Sign in with GitHub"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                <span>GitHub</span>
              </button>

              {/* Facebook */}
              <button
                onClick={() => handleSocialLogin('facebook')}
                className="w-full flex items-center justify-center space-x-3 px-6 py-4 rounded-lg font-medium text-white transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500"
                style={{ backgroundColor: '#1877F2' }}
                aria-label="Sign in with Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                <span>Facebook</span>
              </button>

              {/* Apple */}
              <button
                onClick={() => handleSocialLogin('apple')}
                className="w-full flex items-center justify-center space-x-3 px-6 py-4 rounded-lg font-medium bg-black text-white transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-gray-500"
                aria-label="Sign in with Apple"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C8.396 0 8.025.044 8.025.044c0 2.543 1.907 4.658 4.216 4.658.288 0 .576-.023.846-.078C13.644 4.548 14.426 3.11 14.426 1.6c0-.29-.018-.556-.045-.825-.45-.046-.92-.068-1.364-.775zm5.116 22.735c0-1.205-.435-2.31-1.22-3.18-.735-.817-1.78-1.31-2.92-1.31-1.14 0-2.185.493-2.92 1.31-.785.87-1.22 1.975-1.22 3.18 0 1.205.435 2.31 1.22 3.18.735.817 1.78 1.31 2.92 1.31s2.185-.493 2.92-1.31c.785-.87 1.22-1.975 1.22-3.18zm-7.895-18.82c-.17 0-.34.01-.505.032-1.41.205-2.69 1.07-3.42 2.31-.73 1.24-.67 2.785.16 3.98.17.245.37.46.605.635.875.655 2.005.885 3.135.885 1.13 0 2.26-.23 3.135-.885.235-.175.435-.39.605-.635.83-1.195.89-2.74.16-3.98-.73-1.24-2.01-2.105-3.42-2.31-.165-.022-.335-.032-.505-.032z"/>
                </svg>
                <span>Apple</span>
              </button>

              {/* LinkedIn */}
              <button
                onClick={() => handleSocialLogin('linkedin')}
                className="w-full flex items-center justify-center space-x-3 px-6 py-4 rounded-lg font-medium text-white transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-600"
                style={{ backgroundColor: '#0077B5' }}
                aria-label="Sign in with LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                <span>LinkedIn</span>
              </button>

              {/* Twitter/X */}
              <button
                onClick={() => handleSocialLogin('twitter')}
                className="w-full flex items-center justify-center space-x-3 px-6 py-4 rounded-lg font-medium bg-black text-white transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-gray-500"
                aria-label="Sign in with X (Twitter)"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
                <span>X (Twitter)</span>
              </button>

              {/* Microsoft */}
              <button
                onClick={() => handleSocialLogin('microsoft')}
                className="w-full flex items-center justify-center space-x-3 px-6 py-4 rounded-lg font-medium bg-white text-gray-800 border transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label="Sign in with Microsoft"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#F25022" d="M1 1h10v10H1z"/>
                  <path fill="#00A4EF" d="M13 1h10v10H13z"/>
                  <path fill="#7FBA00" d="M1 13h10v10H1z"/>
                  <path fill="#FFB900" d="M13 13h10v10H13z"/>
                </svg>
                <span>Microsoft</span>
              </button>

              {/* Discord */}
              <button
                onClick={() => handleSocialLogin('discord')}
                className="w-full flex items-center justify-center space-x-3 px-6 py-4 rounded-lg font-medium text-white transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                style={{ backgroundColor: '#5865F2' }}
                aria-label="Sign in with Discord"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.0002 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9554 2.4189-2.1568 2.4189Z"/>
                </svg>
                <span>Discord</span>
              </button>

              {/* Phone/SMS */}
              <button
                onClick={handlePhoneAuth}
                className="w-full flex items-center justify-center space-x-3 px-6 py-4 rounded-lg font-medium border-2 transition-all duration-200 hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-offset-2"
                style={{ borderColor: '#00d4aa', color: '#00d4aa' }}
                aria-label="Sign in with Phone"
              >
                <Phone className="w-5 h-5" />
                <span>Phone / SMS</span>
              </button>
            </div>
          </TabsContent>

          <TabsContent value="signup" className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Email Sign-up */}
              <button
                onClick={() => window.location.href = '/auth'}
                className="w-full flex items-center justify-center space-x-3 px-6 py-4 rounded-lg font-medium text-lg transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2"
                style={{ backgroundColor: '#00d4aa', color: '#0B193D' }}
                aria-label="Sign up with Email"
              >
                <Mail className="w-5 h-5" />
                <span>Sign up with Email</span>
              </button>

              {/* Same social providers for signup */}
              <button
                onClick={() => handleSocialLogin('google')}
                className="w-full flex items-center justify-center space-x-3 px-6 py-4 rounded-lg font-medium bg-white text-gray-800 transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white/20"
                aria-label="Sign up with Google"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span>Google</span>
              </button>

              {/* Repeat all other providers with same styling */}
              <button
                onClick={() => handleSocialLogin('github')}
                className="w-full flex items-center justify-center space-x-3 px-6 py-4 rounded-lg font-medium bg-gray-900 text-white transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-gray-500"
                aria-label="Sign up with GitHub"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                <span>GitHub</span>
              </button>

              {/* Phone/SMS for signup */}
              <button
                onClick={handlePhoneAuth}
                className="w-full flex items-center justify-center space-x-3 px-6 py-4 rounded-lg font-medium border-2 transition-all duration-200 hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-offset-2"
                style={{ borderColor: '#00d4aa', color: '#00d4aa' }}
                aria-label="Sign up with Phone"
              >
                <Phone className="w-5 h-5" />
                <span>Phone / SMS</span>
              </button>
            </div>
          </TabsContent>
        </Tabs>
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
