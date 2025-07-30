
import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { GlobalSidebar } from "@/components/GlobalSidebar";
import "./i18n";

// Import all pages
import Landing from "@/pages/landing";
import Dashboard from "@/pages/dashboard";
import Scanner from "@/pages/scanner";
import Analytics from "@/pages/analytics";
import Community from "@/pages/community";
import Bookmakers from "@/pages/bookmakers";
import Portfolio from "@/pages/portfolio";
import Settings from "@/pages/settings";
import Profile from "@/pages/profile";
import Notifications from "@/pages/notifications";
import NotificationsCenter from "@/pages/notifications-center";
import Achievements from "@/pages/achievements";
import Bonuses from "@/pages/bonuses";
import Events from "@/pages/events";
import LearningHub from "@/pages/learning-hub";
import MLPredictions from "@/pages/ml-predictions";
import BetExecutor from "@/pages/bet-executor";
import RiskManagement from "@/pages/risk-management";
import Matcher from "@/pages/matcher";
import LiveOpportunities from "@/pages/live-opportunities";
import CompetitiveIntelligence from "@/pages/competitive-intelligence";
import Integrations from "@/pages/integrations";
import Affiliate from "@/pages/affiliate";
import ReferralDashboard from "@/pages/referral-dashboard";
import AdminDashboard from "@/pages/admin-dashboard";
import Docs from "@/pages/docs";
import ApiDocs from "@/pages/api-docs";
import Security from "@/pages/security";
import Kyc from "@/pages/kyc";
import Plans from "@/pages/plans";
import Upgrade from "@/pages/upgrade";
import Checkout from "@/pages/checkout";
import NotFound from "@/pages/not-found";
import Welcome from "@/pages/welcome";
import { useAuth } from "@/hooks/useAuth";

// Create query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 30000,
    },
  },
});

function Router() {
  const { isAuthenticated, isLoading } = useAuth();
  const { i18n } = useTranslation();

  // Set document direction based on language
  React.useEffect(() => {
    const isRTL = ['ar', 'he', 'fa'].includes(i18n.language);
    document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
  }, [i18n.language]);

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

  // If not authenticated, show landing page
  if (!isAuthenticated) {
    return <Landing />;
  }

  // Authenticated user - show full app with sidebar
  return (
    <div className="flex h-screen bg-[#0B193D]">
      <GlobalSidebar />
      <div className="flex-1 overflow-auto">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/scanner" element={<Scanner />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/community" element={<Community />} />
          <Route path="/bookmakers" element={<Bookmakers />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/notifications-center" element={<NotificationsCenter />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/bonuses" element={<Bonuses />} />
          <Route path="/events" element={<Events />} />
          <Route path="/learning" element={<LearningHub />} />
          <Route path="/ml-predictions" element={<MLPredictions />} />
          <Route path="/bet-executor" element={<BetExecutor />} />
          <Route path="/risk-management" element={<RiskManagement />} />
          <Route path="/matcher" element={<Matcher />} />
          <Route path="/live-opportunities" element={<LiveOpportunities />} />
          <Route path="/competitive-intelligence" element={<CompetitiveIntelligence />} />
          <Route path="/integrations" element={<Integrations />} />
          <Route path="/affiliate" element={<Affiliate />} />
          <Route path="/referral" element={<ReferralDashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/docs" element={<Docs />} />
          <Route path="/api-docs" element={<ApiDocs />} />
          <Route path="/security" element={<Security />} />
          <Route path="/kyc" element={<Kyc />} />
          <Route path="/plans" element={<Plans />} />
          <Route path="/upgrade" element={<Upgrade />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/welcome" element={<Welcome />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Router />
      </BrowserRouter>
    </QueryClientProvider>
  );
}
