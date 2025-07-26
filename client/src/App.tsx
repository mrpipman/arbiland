import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/landing";
import Dashboard from "@/pages/dashboard";
import Bookmakers from "@/pages/admin/bookmakers";
import Matcher from "@/pages/matcher";
import Affiliate from "@/pages/affiliate";
import Docs from "@/pages/docs";
import Analytics from "@/pages/analytics";
import TradingDashboard from "@/pages/trading-dashboard";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import "./i18n";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();
  const { i18n } = useTranslation();

  useEffect(() => {
    // Set document direction based on language
    const isRTL = i18n.language === 'ar';
    document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
  }, [i18n.language]);

  return (
    <Switch>
      {isLoading || !isAuthenticated ? (
        <Route path="/" component={Landing} />
      ) : (
        <>
          <Route path="/" component={Dashboard} />
          <Route path="/bookmakers" component={Bookmakers} />
          <Route path="/matcher" component={Matcher} />
          <Route path="/affiliate" component={Affiliate} />
          <Route path="/docs" component={Docs} />
          <Route path="/analytics" component={Analytics} />
          <Route path="/opportunities" component={TradingDashboard} />
          <Route path="/predictions" component={TradingDashboard} />
          <Route path="/trading" component={TradingDashboard} />
          <Route path="/settings" component={Dashboard} />
        </>
      )}
      <Route component={NotFound} />
    </Switch>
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
