import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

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

function Router() {
  const { isAuthenticated, isLoading } = useSimpleAuth();

  // Show loading state
  if (isLoading) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        background: '#0B193D', 
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{ color: 'white', fontSize: '18px' }}>Loading ArbiBoard...</div>
      </div>
    );
  }

  // For now, always show landing page to test basic functionality
  return (
    <div className="min-h-screen bg-[#0B193D]">
      <Routes>
        <Route path="*" element={<Landing />} />
      </Routes>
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