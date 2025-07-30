import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { useAuth } from "@/hooks/useAuth";

function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0B193D] text-white p-8">
      <h1 className="text-4xl font-bold mb-4 text-[#00d4aa]">ArbiBoard</h1>
      <p className="text-xl mb-8">Professional Sports Betting Arbitrage Platform</p>
      
      <div className="bg-gray-800 rounded-lg p-6 mb-6">
        <h2 className="text-2xl font-semibold mb-4">🎯 Access Platform</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a href="/api/login" className="bg-[#00d4aa] hover:bg-[#00c199] text-white p-4 rounded-lg text-center font-semibold transition-colors">
            Standard Login
          </a>
          <a href="/api/login?plan=admin" className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-lg text-center font-semibold transition-colors">
            Admin Access
          </a>
          <a href="/api/login?plan=premium" className="bg-purple-600 hover:bg-purple-700 text-white p-4 rounded-lg text-center font-semibold transition-colors">
            Premium Trial
          </a>
        </div>
      </div>
    </div>
  );
}

function Dashboard() {
  const { user } = useAuth();
  
  return (
    <div className="min-h-screen bg-[#0B193D] text-white p-8">
      <h1 className="text-4xl font-bold mb-4 text-[#00d4aa]">ArbiBoard Dashboard</h1>
      
      <div className="bg-gray-800 rounded-lg p-6 mb-6">
        <h2 className="text-2xl font-semibold mb-4">Welcome Back!</h2>
        <p className="text-lg">User: {user?.email}</p>
        <p className="text-lg">Plan: {user?.plan || 'Free Trial'}</p>
        <p className="text-lg">Role: {user?.role || 'User'}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-4 text-green-400">Active Opportunities</h3>
          <div className="text-3xl font-bold text-white">47</div>
          <p className="text-gray-400">Live arbitrage opportunities</p>
        </div>
        
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-4 text-blue-400">Today's Profit</h3>
          <div className="text-3xl font-bold text-green-400">€1,247</div>
          <p className="text-gray-400">+12.3% from yesterday</p>
        </div>
        
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-4 text-purple-400">Success Rate</h3>
          <div className="text-3xl font-bold text-white">94.7%</div>
          <p className="text-gray-400">Last 30 days</p>
        </div>
      </div>
    </div>
  );
}

function AppContent() {
  const { isAuthenticated, isLoading, user } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0B193D] text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00d4aa] mx-auto mb-4"></div>
          <p>Loading ArbiBoard...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LandingPage />;
  }

  return <Dashboard />;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}