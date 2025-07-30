import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route, Switch } from "wouter";

// Import solo le pagine essenziali per iniziare
import Landing from "@/pages/landing";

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

// Simple auth state (without external dependencies)
function useSimpleAuth() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    // Simulate auth check
    setTimeout(() => {
      setIsLoading(false);
      // For now, assume not authenticated to show landing
      setIsAuthenticated(false);
    }, 1000);
  }, []);

  return { isAuthenticated, isLoading };
}

function AppRouter() {
  // Temporarily skip auth loading to test basic rendering
  console.log('[DEBUG] AppRouter rendering');
  
  return (
    <div className="min-h-screen bg-[#0B193D] text-white p-8">
      <h1 className="text-4xl font-bold mb-4">ArbiBoard - Sports Betting Arbitrage</h1>
      <p className="text-lg mb-8">Professional platform for finding guaranteed profit opportunities</p>
      <div className="bg-gray-800 p-4 rounded">
        <h2 className="text-2xl mb-4">Basic App Test</h2>
        <p>If you see this, React is working correctly!</p>
        <p>Testing Tailwind CSS styling...</p>
      </div>
      <Switch>
        <Route path="/" component={Landing} />
        <Route>
          <Landing />
        </Route>
      </Switch>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppRouter />
    </QueryClientProvider>
  );
}