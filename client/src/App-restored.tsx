import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";

// Core pages
import Landing from "@/pages/landing";
import DashboardSimple from "@/pages/dashboard-simple";
import NotFound from "@/pages/not-found";
import LiveOpportunities from "@/pages/live-opportunities";
import MLPredictions from "@/pages/ml-predictions";
import Bookmakers from "@/pages/bookmakers";
import Matcher from "@/pages/matcher";
import Affiliate from "@/pages/affiliate";
import AnalyticsPage from "@/pages/analytics-working";
import Achievements from "@/pages/achievements";
import Community from "@/pages/community";
import Learning from "@/pages/learning";
import Plans from "@/pages/plans";
import Settings from "@/pages/settings";
import Scanner from "@/pages/scanner";
import ApiDocs from "@/pages/api-docs";
import Events from "@/pages/events";

// Admin pages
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
import Security from "@/pages/security";

// Simple GlobalSidebar component without complex dependencies
function SimpleSidebar() {
  const { user } = useAuth();
  
  const navItems = [
    { name: 'Dashboard', href: '/', icon: '🏠' },
    { name: 'Live Opportunities', href: '/opportunities', icon: '⚡' },
    { name: 'Scanner', href: '/scanner', icon: '🔍' },
    { name: 'Bookmakers', href: '/bookmakers', icon: '🏪' },
    { name: 'Analytics', href: '/analytics', icon: '📊' },
    { name: 'Learning', href: '/learning', icon: '📚' },
    { name: 'Settings', href: '/settings', icon: '⚙️' },
  ];

  if (user?.role === 'admin') {
    navItems.push(
      { name: 'Admin Dashboard', href: '/admin/dashboard', icon: '👑' },
      { name: 'Affiliate Revenue', href: '/admin/affiliate-revenue', icon: '💰' }
    );
  }

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-[#0B193D] border-r border-white/10 text-white p-4">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#00d4aa]">ArbiBoard</h1>
        <p className="text-sm text-gray-300">Beat the Odds</p>
      </div>
      
      <nav className="space-y-2">
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            <span className="text-xl">{item.icon}</span>
            <span>{item.name}</span>
          </a>
        ))}
      </nav>
      
      <div className="absolute bottom-4 left-4 right-4">
        <div className="bg-white/5 rounded-lg p-3">
          <p className="text-sm text-white">
            {user?.email || 'Not logged in'}
          </p>
          <p className="text-xs text-gray-300">
            {user?.role === 'admin' ? 'Admin Access' : user?.plan || 'Free Trial'}
          </p>
        </div>
      </div>
    </aside>
  );
}

function Router() {
  const { isAuthenticated } = useAuth();

  // If not authenticated, show landing page
  if (!isAuthenticated) {
    return <Landing />;
  }

  // If authenticated, show app with sidebar
  return (
    <>
      <SimpleSidebar />
      
      <div className="ml-64 min-h-screen bg-[#0B193D]">
        <Switch>
          <Route path="/" component={DashboardSimple} />
          <Route path="/opportunities" component={LiveOpportunities} />
          <Route path="/scanner" component={Scanner} />
          <Route path="/bookmakers" component={Bookmakers} />
          <Route path="/matcher" component={Matcher} />
          <Route path="/affiliate" component={Affiliate} />
          <Route path="/analytics" component={AnalyticsPage} />
          <Route path="/predictions" component={MLPredictions} />
          <Route path="/achievements" component={Achievements} />
          <Route path="/community" component={Community} />
          <Route path="/learning" component={Learning} />
          <Route path="/plans" component={Plans} />
          <Route path="/settings" component={Settings} />
          <Route path="/api-docs" component={ApiDocs} />
          <Route path="/events" component={Events} />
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
          <Route path="/security" component={Security} />
          <Route component={NotFound} />
        </Switch>
      </div>
    </>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
    </QueryClientProvider>
  );
}