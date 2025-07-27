import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth, AuthProvider } from "@/hooks/use-auth";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/landing";
import Dashboard from "@/pages/dashboard";
import LiveOpportunities from "@/pages/live-opportunities";
import MLPredictions from "@/pages/ml-predictions";
import Bookmakers from "@/pages/admin/bookmakers";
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
import Billing from "@/pages/billing";
import AuthSimple from "@/pages/auth-simple";

import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { GlobalSidebar } from "@/components/GlobalSidebar";
import "./i18n";

function Router() {
  const { user, isLoading } = useAuth();
  const { i18n } = useTranslation();
  
  // Debug logging
  console.log('Router state:', { user, isLoading, isAuthenticated: !!user });

  useEffect(() => {
    // Set document direction based on language
    const isRTL = i18n.language === 'ar';
    document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
  }, [i18n.language]);

  return (
    <>
      {/* Global Sidebar - Only show when authenticated */}
      {!isLoading && user && <GlobalSidebar />}
      
      <div className={`${!isLoading && user ? 'ml-64' : ''} min-h-screen`} style={{ backgroundColor: '#0B193D' }}>
        <Switch>
          {isLoading || !user ? (
            <>
              <Route path="/" component={Landing} />
              <Route path="/auth" component={AuthSimple} />
            </>
          ) : (
            <>
              <Route path="/" component={Dashboard} />
              <Route path="/bookmakers" component={Bookmakers} />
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
              <Route path="/billing" component={Billing} />

            </>
          )}
          <Route component={NotFound} />
        </Switch>
      </div>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
