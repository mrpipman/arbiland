import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route, Switch } from "wouter";

// Core pages
import Landing from "@/pages/landing";
import Dashboard from "@/pages/dashboard";
import Scanner from "@/pages/scanner";
import LiveOpportunities from "@/pages/live-opportunities";
import MlPredictions from "@/pages/ml-predictions";
import Analytics from "@/pages/analytics";
import Bookmakers from "@/pages/bookmakers";
import Learning from "@/pages/learning";
import Settings from "@/pages/settings";
import Affiliate from "@/pages/affiliate";
import Plans from "@/pages/plans";

// Admin pages
import AdminDashboard from "@/pages/admin/dashboard";
import AdminBookmakers from "@/pages/admin/bookmakers";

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

// Simple auth state for testing
function useSimpleAuth() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    // Check for authentication
    fetch('/api/auth/me')
      .then(res => res.json())
      .then(data => {
        setIsAuthenticated(!!data.user);
        setIsLoading(false);
      })
      .catch(() => {
        setIsAuthenticated(false);
        setIsLoading(false);
      });
  }, []);

  return { isAuthenticated, isLoading };
}

function AppRouter() {
  const { isAuthenticated, isLoading } = useSimpleAuth();
  
  if (isLoading) {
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
    return <Landing />;
  }
  
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/scanner" component={Scanner} />
      <Route path="/opportunities" component={LiveOpportunities} />
      <Route path="/live-opportunities" component={LiveOpportunities} />
      <Route path="/predictions" component={MlPredictions} />
      <Route path="/ml-predictions" component={MlPredictions} />
      <Route path="/analytics" component={Analytics} />
      <Route path="/bookmakers" component={Bookmakers} />
      <Route path="/learning" component={Learning} />
      <Route path="/settings" component={Settings} />
      <Route path="/affiliate" component={Affiliate} />
      <Route path="/plans" component={Plans} />
      <Route path="/admin/dashboard" component={AdminDashboard} />
      <Route path="/admin/bookmakers" component={AdminBookmakers} />
      <Route component={Landing} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppRouter />
    </QueryClientProvider>
  );
}