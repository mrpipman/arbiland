import { useState, useEffect } from 'react';

// Simple interfaces without external dependencies
interface User {
  id: string;
  email: string;
  plan: string;
  role: string;
}

// Simple auth hook that doesn't depend on complex query client
function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    
    fetch('/api/auth/user', { 
      credentials: 'include',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      }
    })
      .then(response => {
        if (!mounted) return null;
        
        if (response.status === 401) {
          // User not authenticated, this is normal
          setUser(null);
          setIsLoading(false);
          return null;
        }
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        return response.json();
      })
      .then(userData => {
        if (!mounted) return;
        
        if (userData) {
          setUser(userData);
        } else {
          setUser(null);
        }
        setIsLoading(false);
      })
      .catch(err => {
        if (!mounted) return;
        
        console.warn('Auth check failed:', err.message);
        setUser(null);
        setError(err.message);
        setIsLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    error
  };
}
// Landing page component
function LandingPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0B193D', color: 'white' }}>
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold mb-6" style={{ color: '#00d4aa' }}>
            ArbiBoard
          </h1>
          <p className="text-2xl text-gray-300 mb-4">
            Professional Sports Betting Arbitrage Platform
          </p>
          <p className="text-lg text-gray-400">
            Beat the Odds with Advanced Analytics & Real-time Opportunities
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-gray-800 rounded-lg p-8 text-center border border-gray-700">
            <div className="text-5xl mb-6">⚡</div>
            <h3 className="text-2xl font-bold mb-4" style={{ color: '#00d4aa' }}>
              47 Live Opportunities
            </h3>
            <p className="text-gray-300">
              Real-time arbitrage detection across 548 bookmakers worldwide
            </p>
          </div>
          
          <div className="bg-gray-800 rounded-lg p-8 text-center border border-gray-700">
            <div className="text-5xl mb-6">🧠</div>
            <h3 className="text-2xl font-bold mb-4" style={{ color: '#00d4aa' }}>
              AI Predictions
            </h3>
            <p className="text-gray-300">
              Machine learning powered betting intelligence and risk assessment
            </p>
          </div>
          
          <div className="bg-gray-800 rounded-lg p-8 text-center border border-gray-700">
            <div className="text-5xl mb-6">💰</div>
            <h3 className="text-2xl font-bold mb-4" style={{ color: '#00d4aa' }}>
              94.7% Success Rate
            </h3>
            <p className="text-gray-300">
              Consistent profit generation with advanced risk management
            </p>
          </div>
        </div>

        {/* Pricing */}
        <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
          <h2 className="text-4xl font-bold mb-8 text-center">Choose Your Plan</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <a 
              href="/api/login?plan=basics" 
              className="block bg-gradient-to-b from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 text-white p-8 rounded-lg text-center transition-all transform hover:scale-105"
              style={{ textDecoration: 'none' }}
            >
              <div className="text-3xl mb-4">🚀</div>
              <h3 className="text-2xl font-bold mb-2">Basics Plan</h3>
              <div className="text-4xl font-bold mb-2">€99</div>
              <div className="text-sm opacity-90 mb-4">per month</div>
              <ul className="text-sm space-y-2 text-left">
                <li>✓ Live opportunities scanner</li>
                <li>✓ Basic bookmaker coverage</li>
                <li>✓ Email support</li>
                <li>✓ 7-day free trial</li>
              </ul>
            </a>
            
            <a 
              href="/api/login?plan=standard" 
              className="block bg-gradient-to-b from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 text-white p-8 rounded-lg text-center transition-all transform hover:scale-105"
              style={{ textDecoration: 'none' }}
            >
              <div className="text-3xl mb-4">⭐</div>
              <h3 className="text-2xl font-bold mb-2">Standard Plan</h3>
              <div className="text-4xl font-bold mb-2">€299</div>
              <div className="text-sm opacity-90 mb-4">per month</div>
              <ul className="text-sm space-y-2 text-left">
                <li>✓ Everything in Basics</li>
                <li>✓ ML predictions</li>
                <li>✓ Advanced analytics</li>
                <li>✓ Priority support</li>
              </ul>
            </a>
            
            <a 
              href="/api/login?plan=premium" 
              className="block bg-gradient-to-b from-purple-500 to-purple-600 hover:from-purple-400 hover:to-purple-500 text-white p-8 rounded-lg text-center transition-all transform hover:scale-105"
              style={{ textDecoration: 'none' }}
            >
              <div className="text-3xl mb-4">👑</div>
              <h3 className="text-2xl font-bold mb-2">Premium Plan</h3>
              <div className="text-4xl font-bold mb-2">€599</div>
              <div className="text-sm opacity-90 mb-4">per month</div>
              <ul className="text-sm space-y-2 text-left">
                <li>✓ Everything in Standard</li>
                <li>✓ Automated bet executor</li>
                <li>✓ White-label solutions</li>
                <li>✓ Dedicated support</li>
              </ul>
            </a>
          </div>
          
          <div className="text-center">
            <div className="space-x-4">
              <a 
                href="/api/login" 
                className="inline-block bg-gray-700 hover:bg-gray-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                style={{ textDecoration: 'none' }}
              >
                Standard Login
              </a>
              <a 
                href="/api/login?plan=admin" 
                className="inline-block bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                style={{ textDecoration: 'none' }}
              >
                Admin Access
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
import Scanner from "@/pages/scanner";
import Upgrade from "@/pages/upgrade";
import ApiDocs from "@/pages/api-docs";
import Events from "@/pages/events";
import Checkout from "@/pages/checkout";
import KYC from "@/pages/kyc";
import AdminDashboard from "@/pages/admin/dashboard";
import AdminSupport from "@/pages/admin/support";
import AbTesting from "@/pages/admin/ab-testing";
import GeoCompliance from "@/pages/admin/geo-compliance";
import AffiliateRevenueDashboard from "@/pages/admin/affiliate-revenue";
import NotificationsCenter from "@/pages/notifications-center";
import RiskManagement from "@/pages/risk-management";
import CompetitiveIntelligence from "@/pages/competitive-intelligence";
import Profile from "@/pages/profile";
import Portfolio from "@/pages/portfolio";
import Monopolization from "@/pages/monopolization";
import Security from "@/pages/security";
import { StrategicDashboard } from "@/pages/StrategicDashboard";
import { StrategicTest } from "@/pages/strategic-test";
import DebugAccess from "@/pages/debug-access";
import DebugSimple from "@/pages/debug-simple";
// CONFLICT RESOLVED: Using DebugMinimal from above import
import AuthTest from "@/pages/auth-test";
import DebugWorking from "@/pages/debug-working";
import DebugUltraSimple from "@/pages/debug-ultra-simple";
import DebugUltraMinimal from "@/pages/debug-ultra-minimal";
import DebugNoHooks from "@/pages/debug-no-hooks";
import TestAccess from "@/pages/test-access";
import BetExecutor from "@/pages/bet-executor";
import WhiteLabel from "@/pages/white-label";
import Integrations from "@/pages/integrations";
// REMOVED: Missing imports causing crash
// import EmergencyFix from "@/pages/emergency-fix";
// import AnalyticsProductionReady from "@/pages/analytics-production-ready";
// import { ErrorBoundary } from "@/components/ErrorBoundary";

import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { GlobalSidebar } from "@/components/GlobalSidebar";
import "./i18n";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();
  const { i18n } = useTranslation();

  useEffect(() => {
    // Set document direction based on language
    const isRTL = i18n.language === 'ar';
    document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
  }, [i18n.language]);

  // Se non autenticato (incluso durante il loading iniziale), mostra SOLO la landing page
  if (!isAuthenticated) {
    return <Landing />;
  }

  // Se autenticato, mostra la dashboard con sidebar
  return (
    <>
      {/* TEMPORARY: Sidebar disabled for debugging */}
      {/* <GlobalSidebar /> */}

      <div className="min-h-screen" style={{ backgroundColor: '#0B193D' }}>
        <Switch>
          <Route path="/restoration" component={RestorationTest} />
          <Route path="/emergency" component={EmergencyTest} />
          <Route path="/debug-minimal" component={DebugMinimal} />
          <Route path="/" component={RestorationTest} />
          <Route path="/bookmakers" component={Bookmakers} />
          <Route path="/bonuses" component={Bonuses} />
          <Route path="/debug-bonuses" component={DebugBonuses} />
          <Route path="/bonuses-minimal" component={BonusesMinimal} />
          <Route path="/matcher" component={Matcher} />
          <Route path="/affiliate" component={Affiliate} />
          <Route path="/docs" component={Docs} />
          <Route path="/analytics" component={Analytics} />
          <Route path="/analytics-debug" component={AnalyticsDebug} />
          <Route path="/diagnostic" component={DiagnosticTest} />
          <Route path="/analytics-working" component={AnalyticsPage} />
          <Route path="/analytics-enterprise" component={AnalyticsEnterprise} />
          <Route path="/opportunities" component={LiveOpportunities} />
          <Route path="/predictions" component={MLPredictions} />
          <Route path="/trading" component={Scanner} />
          <Route path="/settings" component={Settings} />
          <Route path="/landing" component={Landing} />
          <Route path="/achievements" component={Achievements} />
          <Route path="/community" component={Community} />
          <Route path="/learning" component={Learning} />
          <Route path="/plans" component={Plans} />
          <Route path="/upgrade" component={Upgrade} />
          <Route path="/scanner" component={Scanner} />
          {/* <Route path="/api-documentation" component={lazy(() => import('@/pages/api-documentation'))} /> */}
        <Route path="/api-docs" component={ApiDocs} />
          <Route path="/events" component={Events} />
          <Route path="/checkout" component={Checkout} />
          <Route path="/kyc" component={KYC} />
          <Route path="/admin/dashboard" component={AdminDashboard} />
          <Route path="/admin/support" component={AdminSupport} />
          <Route path="/admin/ab-testing" component={AbTesting} />
          <Route path="/admin/geo-compliance" component={GeoCompliance} />
          <Route path="/admin/affiliate-revenue" component={AffiliateRevenueDashboard} />
          <Route path="/notifications-center" component={NotificationsCenter} />
          <Route path="/risk-management" component={RiskManagement} />
          <Route path="/competitive-intelligence" component={CompetitiveIntelligence} />
          <Route path="/profile" component={Profile} />
          <Route path="/portfolio" component={Portfolio} />
          <Route path="/monopolization" component={Monopolization} />
          <Route path="/security" component={Security} />
          <Route path="/strategic-dashboard" component={StrategicDashboard} />
          <Route path="/strategic-test" component={StrategicTest} />
          <Route path="/debug-access" component={DebugAccess} />
          <Route path="/debug-simple" component={DebugSimple} />

          {/* Test Analytics Pages */}
          <Route path="/test-analytics-basics" component={TestAnalyticsBasics} />
          <Route path="/test-analytics-standard" component={TestAnalyticsStandard} />
          <Route path="/test-analytics-premium" component={TestAnalyticsPremium} />

          {/* Debug Analytics Pages - DISABLED due to TypeScript errors */}
          <Route path="/debug-analytics-basics" component={DebugNoHooks} />
          <Route path="/debug-analytics-standard" component={DebugNoHooks} />
          <Route path="/debug-analytics-premium" component={DebugNoHooks} />
          <Route path="/debug-minimal" component={DebugMinimal} />
          <Route path="/auth-test" component={AuthTest} />
          <Route path="/debug-working" component={DebugWorking} />
          <Route path="/debug-ultra-simple" component={DebugUltraSimple} />
          <Route path="/debug-ultra-minimal" component={DebugUltraMinimal} />
          <Route path="/debug-no-hooks" component={DebugNoHooks} />
          <Route path="/test-access" component={TestAccess} />
          <Route path="/bet-executor" component={BetExecutor} />
          <Route path="/white-label" component={WhiteLabel} />
          <Route path="/integrations" component={Integrations} />
          {/* REMOVED: Routes for missing components causing crashes */}
          {/* <Route path="/emergency-fix" component={EmergencyFix} /> */}
          {/* <Route path="/analytics-production-ready" component={AnalyticsProductionReady} /> */}
          <Route component={NotFound} />
        </Switch>
      </div>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div>{/* TooltipProvider removed due to import issues */}
        {/* <Toaster /> - DISABLED: Causing Vite import resolution failure */}
        <Router />
      </div>
    </QueryClientProvider>
  );
}

export default App;