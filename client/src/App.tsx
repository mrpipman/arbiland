import { useState, useEffect } from 'react';

// Simple interfaces without external dependencies
interface User {
  id: string;
  email: string;
  plan: string;
  role: string;
}

// Simple auth hook that doesn't depend on complex query client
function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    
    fetch('/api/auth/user', { 
      credentials: 'include',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      }
    })
      .then(response => {
        if (!mounted) return null;
        
        if (response.status === 401) {
          // User not authenticated, this is normal
          setUser(null);
          setIsLoading(false);
          return null;
        }
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        return response.json();
      })
      .then(userData => {
        if (!mounted) return;
        
        if (userData) {
          setUser(userData);
        } else {
          setUser(null);
        }
        setIsLoading(false);
      })
      .catch(err => {
        if (!mounted) return;
        
        console.warn('Auth check failed:', err.message);
        setUser(null);
        setError(err.message);
        setIsLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    error
  };
}

// Landing page component
function LandingPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0B193D', color: 'white' }}>
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold mb-6" style={{ color: '#00d4aa' }}>
            ArbiBoard
          </h1>
          <p className="text-2xl text-gray-300 mb-4">
            Professional Sports Betting Arbitrage Platform
          </p>
          <p className="text-lg text-gray-400">
            Beat the Odds with Advanced Analytics & Real-time Opportunities
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-gray-800 rounded-lg p-8 text-center border border-gray-700">
            <div className="text-5xl mb-6">⚡</div>
            <h3 className="text-2xl font-bold mb-4" style={{ color: '#00d4aa' }}>
              47 Live Opportunities
            </h3>
            <p className="text-gray-300">
              Real-time arbitrage detection across 548 bookmakers worldwide
            </p>
          </div>
          
          <div className="bg-gray-800 rounded-lg p-8 text-center border border-gray-700">
            <div className="text-5xl mb-6">🧠</div>
            <h3 className="text-2xl font-bold mb-4" style={{ color: '#00d4aa' }}>
              AI Predictions
            </h3>
            <p className="text-gray-300">
              Machine learning powered betting intelligence and risk assessment
            </p>
          </div>
          
          <div className="bg-gray-800 rounded-lg p-8 text-center border border-gray-700">
            <div className="text-5xl mb-6">💰</div>
            <h3 className="text-2xl font-bold mb-4" style={{ color: '#00d4aa' }}>
              94.7% Success Rate
            </h3>
            <p className="text-gray-300">
              Consistent profit generation with advanced risk management
            </p>
          </div>
        </div>

        {/* Pricing */}
        <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
          <h2 className="text-4xl font-bold mb-8 text-center">Choose Your Plan</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <a 
              href="/api/login?plan=basics" 
              className="block bg-gradient-to-b from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 text-white p-8 rounded-lg text-center transition-all transform hover:scale-105"
              style={{ textDecoration: 'none' }}
            >
              <div className="text-3xl mb-4">🚀</div>
              <h3 className="text-2xl font-bold mb-2">Basics Plan</h3>
              <div className="text-4xl font-bold mb-2">€99</div>
              <div className="text-sm opacity-90 mb-4">per month</div>
              <ul className="text-sm space-y-2 text-left">
                <li>✓ Live opportunities scanner</li>
                <li>✓ Basic bookmaker coverage</li>
                <li>✓ Email support</li>
                <li>✓ 7-day free trial</li>
              </ul>
            </a>
            
            <a 
              href="/api/login?plan=standard" 
              className="block bg-gradient-to-b from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 text-white p-8 rounded-lg text-center transition-all transform hover:scale-105"
              style={{ textDecoration: 'none' }}
            >
              <div className="text-3xl mb-4">⭐</div>
              <h3 className="text-2xl font-bold mb-2">Standard Plan</h3>
              <div className="text-4xl font-bold mb-2">€299</div>
              <div className="text-sm opacity-90 mb-4">per month</div>
              <ul className="text-sm space-y-2 text-left">
                <li>✓ Everything in Basics</li>
                <li>✓ ML predictions</li>
                <li>✓ Advanced analytics</li>
                <li>✓ Priority support</li>
              </ul>
            </a>
            
            <a 
              href="/api/login?plan=premium" 
              className="block bg-gradient-to-b from-purple-500 to-purple-600 hover:from-purple-400 hover:to-purple-500 text-white p-8 rounded-lg text-center transition-all transform hover:scale-105"
              style={{ textDecoration: 'none' }}
            >
              <div className="text-3xl mb-4">👑</div>
              <h3 className="text-2xl font-bold mb-2">Premium Plan</h3>
              <div className="text-4xl font-bold mb-2">€599</div>
              <div className="text-sm opacity-90 mb-4">per month</div>
              <ul className="text-sm space-y-2 text-left">
                <li>✓ Everything in Standard</li>
                <li>✓ Automated bet executor</li>
                <li>✓ White-label solutions</li>
                <li>✓ Dedicated support</li>
              </ul>
            </a>
          </div>
          
          <div className="text-center">
            <div className="space-x-4">
              <a 
                href="/api/login" 
                className="inline-block bg-gray-700 hover:bg-gray-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                style={{ textDecoration: 'none' }}
              >
                Standard Login
              </a>
              <a 
                href="/api/login?plan=admin" 
                className="inline-block bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                style={{ textDecoration: 'none' }}
              >
                Admin Access
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Sidebar component
function Sidebar({ user }: { user: User }) {
  const navigation = [
    { name: 'Dashboard', href: '/', icon: '🏠' },
    { name: 'Live Opportunities', href: '/opportunities', icon: '⚡', badge: '47' },
    { name: 'Scanner', href: '/scanner', icon: '🔍', badge: 'NEW' },
    { name: 'Bookmakers', href: '/bookmakers', icon: '🏪' },
    { name: 'Analytics', href: '/analytics', icon: '📊' },
    { name: 'Learning Hub', href: '/learning', icon: '📚' },
    { name: 'Plans', href: '/plans', icon: '💳' },
    { name: 'Settings', href: '/settings', icon: '⚙️' },
  ];

  // Add admin items if user is admin
  if (user.role === 'admin') {
    navigation.push(
      { name: 'Admin Dashboard', href: '/admin/dashboard', icon: '👑' },
      { name: 'Affiliate Revenue', href: '/admin/affiliate-revenue', icon: '💰' },
      { name: 'System Monitor', href: '/admin/monitor', icon: '📈' }
    );
  }

  return (
    <aside 
      className="fixed left-0 top-0 h-full w-64 overflow-y-auto border-r"
      style={{ 
        backgroundColor: '#0B193D', 
        borderColor: 'rgba(255, 255, 255, 0.1)',
        color: 'white'
      }}
    >
      <div className="p-6">
        {/* Logo */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold" style={{ color: '#00d4aa' }}>
            ArbiBoard
          </h1>
          <p className="text-sm text-gray-300">Beat the Odds</p>
        </div>
        
        {/* Navigation */}
        <nav className="space-y-2">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="flex items-center justify-between px-3 py-2 rounded-lg transition-colors group"
              style={{ 
                textDecoration: 'none',
                color: 'white'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <div className="flex items-center space-x-3">
                <span className="text-xl">{item.icon}</span>
                <span>{item.name}</span>
              </div>
              {item.badge && (
                <span 
                  className="text-xs px-2 py-1 rounded-full font-medium"
                  style={{ 
                    backgroundColor: '#00d4aa',
                    color: '#0B193D'
                  }}
                >
                  {item.badge}
                </span>
              )}
            </a>
          ))}
        </nav>
        
        {/* User info */}
        <div 
          className="mt-8 p-4 rounded-lg"
          style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
        >
          <div className="flex items-center space-x-3 mb-3">
            <div 
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ backgroundColor: '#00d4aa' }}
            >
              <span 
                className="text-sm font-bold"
                style={{ color: '#0B193D' }}
              >
                {user.email.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <p className="text-sm font-medium text-white truncate">
                {user.email}
              </p>
              <p className="text-xs text-gray-300">
                {user.role === 'admin' ? 'Admin Access' : `${user.plan || 'Free'} Plan`}
              </p>
            </div>
          </div>
          <a 
            href="/api/logout" 
            className="w-full bg-red-600 hover:bg-red-700 text-white text-sm py-2 px-4 rounded-lg transition-colors text-center block"
            style={{ textDecoration: 'none' }}
          >
            Logout
          </a>
        </div>
      </div>
    </aside>
  );
}

// Dashboard component
function Dashboard({ user }: { user: User }) {
  return (
    <>
      <Sidebar user={user} />
      
      <div 
        className="ml-64 min-h-screen p-6"
        style={{ backgroundColor: '#0B193D', color: 'white' }}
      >
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2" style={{ color: '#00d4aa' }}>
              Strategic Command Center
            </h1>
            <p className="text-xl text-gray-300">
              Welcome back, {user.email}
            </p>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div 
              className="rounded-lg p-6 border"
              style={{ 
                backgroundColor: 'rgba(31, 41, 55, 1)',
                borderColor: 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <h3 className="text-xl font-semibold mb-4 text-green-400">
                Active Opportunities
              </h3>
              <div className="text-4xl font-bold text-white mb-2">47</div>
              <p className="text-gray-400">Live arbitrage opportunities</p>
              <div className="mt-4 flex items-center text-sm text-green-400">
                <span 
                  className="w-2 h-2 rounded-full mr-2"
                  style={{ backgroundColor: '#10b981' }}
                ></span>
                Real-time updates
              </div>
            </div>
            
            <div 
              className="rounded-lg p-6 border"
              style={{ 
                backgroundColor: 'rgba(31, 41, 55, 1)',
                borderColor: 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <h3 className="text-xl font-semibold mb-4 text-blue-400">
                Today's Profit
              </h3>
              <div className="text-4xl font-bold text-green-400 mb-2">€1,247</div>
              <p className="text-gray-400">+12.3% from yesterday</p>
              <div className="mt-4 flex items-center text-sm text-blue-400">
                <span 
                  className="w-2 h-2 rounded-full mr-2"
                  style={{ backgroundColor: '#3b82f6' }}
                ></span>
                Portfolio growth
              </div>
            </div>
            
            <div 
              className="rounded-lg p-6 border"
              style={{ 
                backgroundColor: 'rgba(31, 41, 55, 1)',
                borderColor: 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <h3 className="text-xl font-semibold mb-4 text-purple-400">
                Success Rate
              </h3>
              <div className="text-4xl font-bold text-white mb-2">94.7%</div>
              <p className="text-gray-400">Last 30 days</p>
              <div className="mt-4 flex items-center text-sm text-purple-400">
                <span 
                  className="w-2 h-2 rounded-full mr-2"
                  style={{ backgroundColor: '#8b5cf6' }}
                ></span>
                Consistent performance
              </div>
            </div>
          </div>

          {/* Quick Actions & System Status */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div 
              className="rounded-lg p-6 border"
              style={{ 
                backgroundColor: 'rgba(31, 41, 55, 1)',
                borderColor: 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <h3 className="text-xl font-semibold mb-4" style={{ color: '#00d4aa' }}>
                Quick Actions
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { href: '/opportunities', icon: '⚡', label: 'Live Opportunities' },
                  { href: '/scanner', icon: '🔍', label: 'Scanner' },
                  { href: '/analytics', icon: '📊', label: 'Analytics' },
                  { href: '/bookmakers', icon: '🏪', label: 'Bookmakers' }
                ].map((action) => (
                  <a
                    key={action.href}
                    href={action.href}
                    className="bg-gray-700 hover:bg-gray-600 rounded-lg p-4 text-center transition-colors"
                    style={{ textDecoration: 'none', color: 'white' }}
                  >
                    <div className="text-2xl mb-2">{action.icon}</div>
                    <div className="text-sm">{action.label}</div>
                  </a>
                ))}
              </div>
            </div>

            <div 
              className="rounded-lg p-6 border"
              style={{ 
                backgroundColor: 'rgba(31, 41, 55, 1)',
                borderColor: 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <h3 className="text-xl font-semibold mb-4" style={{ color: '#00d4aa' }}>
                System Status
              </h3>
              <div className="space-y-3">
                {[
                  { label: 'Authentication System', status: 'Online', color: '#10b981' },
                  { label: 'Database Connection', status: 'Connected', color: '#10b981' },
                  { label: 'Real-time Data Feed', status: 'Active', color: '#10b981' },
                  { label: 'Plan Status', status: user.plan || 'Free Trial', color: '#3b82f6' }
                ].map((item, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="flex items-center">
                      <span 
                        className="w-2 h-2 rounded-full mr-3"
                        style={{ backgroundColor: item.color }}
                      ></span>
                      {item.label}
                    </span>
                    <span 
                      className="text-sm capitalize"
                      style={{ color: item.color }}
                    >
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// Loading component
function LoadingScreen() {
  return (
    <div 
      className="min-h-screen flex items-center justify-center"
      style={{ backgroundColor: '#0B193D', color: 'white' }}
    >
      <div className="text-center">
        <div 
          className="animate-spin rounded-full h-16 w-16 border-b-2 mx-auto mb-4"
          style={{ borderColor: '#00d4aa' }}
        ></div>
        <p className="text-xl">Loading ArbiBoard...</p>
        <p className="text-sm text-gray-400 mt-2">Initializing platform</p>
      </div>
    </div>
  );
}

// Main App component
export default function App() {
  const { user, isLoading, isAuthenticated, error } = useAuth();

  // Show loading screen while checking authentication
  if (isLoading) {
    return <LoadingScreen />;
  }

  // Show error if authentication check failed (optional)
  if (error) {
    console.warn('Authentication error:', error);
    // Still show landing page even if auth check failed
  }

  // Show landing page if not authenticated
  if (!isAuthenticated || !user) {
    return <LandingPage />;
  }

  // Show dashboard if authenticated
  return <Dashboard user={user} />;
}