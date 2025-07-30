import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/landing";
import DashboardSimple from "@/pages/dashboard-simple";
import LiveOpportunities from "@/pages/live-opportunities";
import MLPredictions from "@/pages/ml-predictions";
import Bookmakers from "@/pages/bookmakers";
import Bonuses from "@/pages/bonuses-simple";
import DebugBonuses from "@/pages/debug-bonuses";
import BonusesMinimal from "@/pages/bonuses-minimal";
import Matcher from "@/pages/matcher";
import Affiliate from "@/pages/affiliate";
import Docs from "@/pages/docs";
import AnalyticsPage from "@/pages/analytics-working";
import AnalyticsEnterprise from "@/pages/analytics-enterprise";
import TestAnalyticsBasics from "@/pages/test-analytics-basics";
import TestAnalyticsStandard from "@/pages/test-analytics-standard";
import TestAnalyticsPremium from "@/pages/test-analytics-premium";
import Analytics from "./pages/analytics-ultra-minimal";
import AnalyticsDebug from "./pages/analytics-debug";
import AdminAnalytics from "./pages/admin/analytics-admin";
import Achievements from "@/pages/achievements";
import Community from "@/pages/community";
import Learning from "@/pages/learning";
import Plans from "@/pages/plans";
import Settings from "@/pages/settings";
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
import DebugMinimal from "@/pages/debug-minimal";
import AuthTest from "@/pages/auth-test";
import DebugWorking from "@/pages/debug-working";
import DebugUltraSimple from "@/pages/debug-ultra-simple";
import DebugUltraMinimal from "@/pages/debug-ultra-minimal";
import DebugNoHooks from "@/pages/debug-no-hooks";
import TestAccess from "@/pages/test-access";
import BetExecutor from "@/pages/bet-executor";
import WhiteLabel from "@/pages/white-label";
import Integrations from "@/pages/integrations";
import DebugSimpleTest from "@/pages/debug-simple-test";
import RootDebug from "@/pages/root-debug";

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

  // Check if current path is a public debug route
  const currentPath = window.location.pathname;
  const publicDebugRoutes = [
    '/debug-simple-test',
    '/debug-ultra-simple', 
    '/debug-ultra-minimal',
    '/debug-no-hooks',
    '/test-access',
    '/root-debug'
  ];
  
  const isPublicDebugRoute = publicDebugRoutes.includes(currentPath);

  // If it's a public debug route, render without authentication
  if (isPublicDebugRoute) {
    return (
      <Switch>
        <Route path="/debug-simple-test" component={DebugSimpleTest} />
        <Route path="/debug-ultra-simple" component={DebugUltraSimple} />
        <Route path="/debug-ultra-minimal" component={DebugUltraMinimal} />
        <Route path="/debug-no-hooks" component={DebugNoHooks} />
        <Route path="/test-access" component={TestAccess} />
        <Route path="/root-debug" component={RootDebug} />
      </Switch>
    );
  }

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        background: '#0B193D', 
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{ color: 'white', fontSize: '18px' }}>Loading...</div>
      </div>
    );
  }

  // Se non autenticato, mostra la landing page
  if (!isAuthenticated) {
    return <Landing />;
  }

  // Se autenticato, mostra la dashboard con sidebar
  return (
    <>
      <GlobalSidebar />

      <div className="ml-64 min-h-screen" style={{ backgroundColor: '#0B193D' }}>
        <Switch>
          <Route path="/" component={DashboardSimple} />
          <Route path="/bookmakers" component={Bookmakers} />
          <Route path="/bonuses" component={Bonuses} />
          <Route path="/debug-bonuses" component={DebugBonuses} />
          <Route path="/bonuses-minimal" component={BonusesMinimal} />
          <Route path="/matcher" component={Matcher} />
          <Route path="/affiliate" component={Affiliate} />
          <Route path="/docs" component={Docs} />
          <Route path="/analytics" component={Analytics} />
          <Route path="/analytics-debug" component={AnalyticsDebug} />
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
          <Route path="/admin/analytics" component={AdminAnalytics} />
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