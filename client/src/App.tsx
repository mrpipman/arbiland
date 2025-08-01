import { useState, useEffect } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Router, Route, Switch } from 'wouter'

// Core pages
import Landing from "@/pages/landing";
import Dashboard from "@/pages/dashboard";
import Scanner from "@/pages/scanner";
import LiveOpportunities from "@/pages/live-opportunities";
import Opportunities from "@/pages/opportunities";
import MlPredictions from "@/pages/ml-predictions";
import Predictions from "@/pages/predictions";
import Analytics from "@/pages/analytics";
import Bookmakers from "@/pages/bookmakers";
import Learning from "@/pages/learning";
import Settings from "@/pages/settings";
import Affiliate from "@/pages/affiliate";
import Plans from "@/pages/plans";
import Portfolio from "@/pages/portfolio";
import Matcher from "@/pages/matcher";
import Achievements from "@/pages/achievements";
import Community from "@/pages/community";
import Events from "@/pages/events";
import KYC from "@/pages/kyc";
import Bonuses from "@/pages/bonuses";
import Profile from "@/pages/profile";
import Security from "@/pages/security";
import Notifications from "@/pages/notifications";
import NotificationSettings from "@/pages/notification-settings";
import BetExecutor from "@/pages/bet-executor";
import WhiteLabel from "@/pages/white-label";
import Integrations from "@/pages/integrations";

// Admin pages
import AdminDashboard from "@/pages/admin/dashboard";
import AdminBookmakers from "@/pages/admin/bookmakers";
import AdminAffiliateRevenue from "@/pages/admin/affiliate-revenue";
import AdminABTesting from "@/pages/admin/ab-testing";
import AdminGeoCompliance from "@/pages/admin/geo-compliance";
import AdminSupport from "@/pages/admin/support";

// Strategic & Intelligence pages
import { StrategicDashboard } from "@/pages/StrategicDashboard";
import CompetitiveIntelligence from "@/pages/competitive-intelligence";
import RiskManagement from "@/pages/risk-management";
import NotificationsCenter from "@/pages/notifications-center";
import ApiDocs from "@/pages/api-docs";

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

// Simple auth hook with localStorage persistence
function useAuth() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser')
    const isLoggedOut = localStorage.getItem('loggedOut')
    
    if (storedUser && !isLoggedOut) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (error) {
        localStorage.removeItem('currentUser')
      }
    } else if (!isLoggedOut) {
      // Auto-login for demo purposes only if user hasn't explicitly logged out
      const demoUser = {
        id: 'demo-user',
        name: 'Demo Trader',
        email: 'demo@arbiboard.com',
        plan: 'Premium',
        role: 'user'
      }
      setUser(demoUser)
      localStorage.setItem('currentUser', JSON.stringify(demoUser))
    }
    setLoading(false)
  }, [])

  const login = (userData: any) => {
    setUser(userData)
    localStorage.setItem('currentUser', JSON.stringify(userData))
    localStorage.removeItem('loggedOut') // Clear logout flag when logging in
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('currentUser')
    localStorage.setItem('loggedOut', 'true') // Set logout flag
  }

  return { user, loading, login, logout, isAuthenticated: !!user }
}

function AppRouter() {
  const { isAuthenticated, loading, login } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B193D] text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#00d4aa] mx-auto mb-4"></div>
          <p>Loading ArbiBoard...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Landing onLogin={() => {}} />;
  }
  
  return (
    <Switch>
      {/* Core Application Routes */}
      <Route path="/" component={Dashboard} />
      <Route path="/scanner" component={Scanner} />
      <Route path="/opportunities" component={Opportunities} />
      <Route path="/live-opportunities" component={LiveOpportunities} />
      <Route path="/predictions" component={Predictions} />
      <Route path="/ml-predictions" component={MlPredictions} />
      <Route path="/analytics" component={Analytics} />
      <Route path="/bookmakers" component={Bookmakers} />
      <Route path="/learning" component={Learning} />
      <Route path="/portfolio" component={Portfolio} />
      <Route path="/matcher" component={Matcher} />
      <Route path="/achievements" component={Achievements} />
      <Route path="/community" component={Community} />
      <Route path="/events" component={Events} />
      <Route path="/bonuses" component={Bonuses} />
      <Route path="/kyc" component={KYC} />
      
      {/* User Management */}
      <Route path="/profile" component={Profile} />
      <Route path="/security" component={Security} />
      <Route path="/settings" component={Settings} />
      <Route path="/notifications" component={Notifications} />
      <Route path="/notification-settings" component={NotificationSettings} />
      
      {/* Business & Affiliate */}
      <Route path="/affiliate" component={Affiliate} />
      <Route path="/plans" component={Plans} />
      
      {/* Premium Features */}
      <Route path="/bet-executor" component={BetExecutor} />
      <Route path="/white-label" component={WhiteLabel} />
      <Route path="/integrations" component={Integrations} />
      
      {/* Strategic & Intelligence */}
      <Route path="/strategic-dashboard" component={StrategicDashboard} />
      <Route path="/competitive-intelligence" component={CompetitiveIntelligence} />
      <Route path="/risk-management" component={RiskManagement} />
      <Route path="/notifications-center" component={NotificationsCenter} />
      <Route path="/api-docs" component={ApiDocs} />
      
      {/* Admin Routes */}
      <Route path="/admin/dashboard" component={AdminDashboard} />
      <Route path="/admin/bookmakers" component={AdminBookmakers} />
      <Route path="/admin/affiliate-revenue" component={AdminAffiliateRevenue} />
      <Route path="/admin/ab-testing" component={AdminABTesting} />
      <Route path="/admin/geo-compliance" component={AdminGeoCompliance} />
      <Route path="/admin/support" component={AdminSupport} />
      
      {/* Fallback */}
      <Route component={() => <Landing onLogin={() => {}} />} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <AppRouter />
      </Router>
    </QueryClientProvider>
  );
}