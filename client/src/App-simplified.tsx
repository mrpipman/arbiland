import { AuthProvider } from "@/lib/auth";
import { ThemeProvider } from "next-themes";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { Switch, Route } from "wouter";
import { useAuth } from "@/lib/auth";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/dashboard";
import Welcome from "@/pages/welcome";

function Router() {
  const { user, status } = useAuth();
  
  if (status === 'loading') {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }
  
  return (
    <Switch>
      <Route path="/" component={() => user ? <Dashboard /> : <Welcome />} />
      <Route path="/dashboard" component={() => user ? <Dashboard /> : <Welcome />} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-background" data-testid="app">
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <main 
              id="main-content" 
              role="application" 
              aria-label="TaskFlow PWA - Applicazione per Sports Betting"
              className="min-h-screen"
            >
              <Router />
            </main>
            <Toaster />
          </AuthProvider>
        </QueryClientProvider>
      </ThemeProvider>
    </div>
  );
}

export default App;