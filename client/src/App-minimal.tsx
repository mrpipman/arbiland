import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";

// Simple test component
function TestPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <h1 className="text-3xl font-bold mb-4">ArbiBoard - App Working</h1>
      <p className="text-lg mb-4">✅ React app is loading correctly</p>
      <p className="text-lg mb-4">✅ Server is running on port 5000</p>
      <p className="text-lg mb-4">✅ Basic routing is functional</p>
      <div className="mt-8">
        <a href="/test" className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded">
          Test Route
        </a>
      </div>
    </div>
  );
}

function Router() {
  return (
    <div className="min-h-screen">
      <Switch>
        <Route path="/" component={TestPage} />
        <Route path="/test" component={TestPage} />
        <Route component={() => <div className="text-white p-8">Page not found</div>} />
      </Switch>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
    </QueryClientProvider>
  );
}