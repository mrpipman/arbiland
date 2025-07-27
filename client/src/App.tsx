import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/landing";
import Dashboard from "@/pages/dashboard";
import LiveOpportunities from "@/pages/live-opportunities";
import MLPredictions from "@/pages/ml-predictions";
import Bookmakers from "@/pages/admin/bookmakers";
import Bonuses from "@/pages/bonuses-simple";
import DebugBonuses from "@/pages/debug-bonuses";
import BonusesMinimal from "@/pages/bonuses-minimal";
import Matcher from "@/pages/matcher";
import Affiliate from "@/pages/affiliate";
import Docs from "@/pages/docs";
import Analytics from "@/pages/analytics";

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
import PlanDemo from "@/pages/plan-demo";
import DebugSidebar from "@/pages/debug-sidebar";
import DashboardSimple from "@/pages/dashboard-simple";
import DashboardUltraMinimal from "@/pages/dashboard-ultra-minimal";
// import AdminPartnerStats from "@/pages/admin/partner-stats";
// import AdminNotificationAnalytics from "@/pages/admin/notification-analytics";
// import AdminBookmakers from "@/pages/admin/bookmakers";

import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { GlobalSidebar } from "@/components/GlobalSidebar";
import "./i18n";
import { PlanSimulationBanner } from "@/components/PlanSimulationBanner";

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
      <PlanSimulationBanner />
      <GlobalSidebar />
      
      <div className="ml-64 min-h-screen" style={{ backgroundColor: '#0B193D' }}>
        <Switch>
          <Route path="/" component={DashboardUltraMinimal} />
          <Route path="/bookmakers" component={Bookmakers} />
          <Route path="/bonuses" component={Bonuses} />
          <Route path="/debug-bonuses" component={DebugBonuses} />
          <Route path="/bonuses-minimal" component={BonusesMinimal} />
          <Route path="/matcher" component={Matcher} />
          <Route path="/affiliate" component={Affiliate} />
          <Route path="/docs" component={Docs} />
          <Route path="/analytics" component={Analytics} />
          <Route path="/opportunities" component={LiveOpportunities} />
          <Route path="/predictions" component={MLPredictions} />
          <Route path="/trading" component={Scanner} />
          <Route path="/settings" component={Settings} />
          <Route path="/achievements" component={Achievements} />
          <Route path="/community" component={Community} />
          <Route path="/learning" component={Learning} />
          <Route path="/plans" component={Plans} />
          <Route path="/upgrade" component={Upgrade} />
          <Route path="/scanner" component={Scanner} />
          <Route path="/api-docs" component={ApiDocs} />
          <Route path="/events" component={Events} />
          <Route path="/checkout" component={Checkout} />
          <Route path="/kyc" component={KYC} />
          <Route path="/admin/dashboard" component={AdminDashboard} />
          <Route path="/admin/support" component={AdminSupport} />
          <Route path="/admin/ab-testing" component={AbTesting} />
          <Route path="/admin/geo-compliance" component={GeoCompliance} />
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
          <Route path="/debug-minimal" component={DebugMinimal} />
          <Route path="/auth-test" component={AuthTest} />
          <Route path="/debug-working" component={DebugWorking} />
          <Route path="/debug-ultra-simple" component={DebugUltraSimple} />
          <Route path="/plan-demo" component={PlanDemo} />
          <Route path="/debug-sidebar" component={DebugSidebar} />
          <Route path="/dashboard-simple" component={DashboardSimple} />
          <Route path="/dashboard-ultra-minimal" component={DashboardUltraMinimal} />
          <Route path="/dashboard-original" component={Dashboard} />
          {/* <Route path="/admin/partner-stats" component={AdminPartnerStats} />
          <Route path="/admin/notification-analytics" component={AdminNotificationAnalytics} />
          <Route path="/admin/bookmakers" component={AdminBookmakers} /> */}
          <Route component={NotFound} />
        </Switch>
      </div>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
