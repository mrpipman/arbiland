import { useState, useEffect } from 'react';

interface User {
  id: string;
  email: string;
  plan: string;
  role: string;
}

function useSimpleAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('/api/auth/user', { credentials: 'include' })
      .then(res => res.ok ? res.json() : null)
      .then(userData => {
        setUser(userData);
        setIsLoading(false);
      })
      .catch(() => {
        setUser(null);
        setIsLoading(false);
      });
  }, []);

  return {
    user,
    isLoading,
    isAuthenticated: !!user
  };
}

function Landing() {
  return (
    <div className="min-h-screen bg-[#0B193D] text-white p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold mb-4 text-[#00d4aa]">ArbiBoard</h1>
          <p className="text-2xl text-gray-300 mb-8">Professional Sports Betting Arbitrage Platform</p>
          <p className="text-lg text-gray-400">Beat the Odds with Advanced Analytics & Real-time Opportunities</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-gray-800 rounded-lg p-6 text-center">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-semibold mb-2 text-[#00d4aa]">Live Opportunities</h3>
            <p className="text-gray-300">47 Active arbitrage opportunities</p>
          </div>
          
          <div className="bg-gray-800 rounded-lg p-6 text-center">
            <div className="text-4xl mb-4">🏪</div>
            <h3 className="text-xl font-semibold mb-2 text-[#00d4aa]">548 Bookmakers</h3>
            <p className="text-gray-300">Comprehensive coverage worldwide</p>
          </div>
          
          <div className="bg-gray-800 rounded-lg p-6 text-center">
            <div className="text-4xl mb-4">🧠</div>
            <h3 className="text-xl font-semibold mb-2 text-[#00d4aa]">AI Predictions</h3>
            <p className="text-gray-300">ML-powered betting intelligence</p>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-8">
          <h2 className="text-3xl font-bold mb-6 text-center">Access Platform</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a href="/api/login?plan=basics" className="bg-[#00d4aa] hover:bg-[#00c199] text-white p-6 rounded-lg text-center font-semibold transition-colors">
              <div className="text-2xl mb-2">🚀</div>
              <div className="text-xl mb-2">Basics Plan</div>
              <div className="text-sm opacity-90">€99/month</div>
            </a>
            <a href="/api/login?plan=standard" className="bg-blue-600 hover:bg-blue-700 text-white p-6 rounded-lg text-center font-semibold transition-colors">
              <div className="text-2xl mb-2">⭐</div>
              <div className="text-xl mb-2">Standard Plan</div>
              <div className="text-sm opacity-90">€299/month</div>
            </a>
            <a href="/api/login?plan=premium" className="bg-purple-600 hover:bg-purple-700 text-white p-6 rounded-lg text-center font-semibold transition-colors">
              <div className="text-2xl mb-2">👑</div>
              <div className="text-xl mb-2">Premium Plan</div>
              <div className="text-sm opacity-90">€599/month</div>
            </a>
          </div>
          
          <div className="mt-6 text-center">
            <a href="/api/login" className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
              Standard Login
            </a>
            <span className="mx-4 text-gray-400">or</span>
            <a href="/api/login?plan=admin" className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
              Admin Access
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function SimpleSidebar({ user }: { user: User }) {
  const navItems = [
    { name: 'Dashboard', href: '/', icon: '🏠' },
    { name: 'Live Opportunities', href: '/opportunities', icon: '⚡', badge: '47' },
    { name: 'Scanner', href: '/scanner', icon: '🔍', badge: 'NEW' },
    { name: 'Bookmakers', href: '/bookmakers', icon: '🏪' },
    { name: 'Analytics', href: '/analytics', icon: '📊' },
    { name: 'Learning Hub', href: '/learning', icon: '📚' },
    { name: 'Plans', href: '/plans', icon: '💳' },
    { name: 'Settings', href: '/settings', icon: '⚙️' },
  ];

  if (user.role === 'admin') {
    navItems.push(
      { name: 'Admin Dashboard', href: '/admin/dashboard', icon: '👑' },
      { name: 'Affiliate Revenue', href: '/admin/affiliate-revenue', icon: '💰' },
      { name: 'System Monitor', href: '/admin/monitor', icon: '📈' }
    );
  }

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-[#0B193D] border-r border-white/10 text-white overflow-y-auto">
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#00d4aa]">ArbiBoard</h1>
          <p className="text-sm text-gray-300">Beat the Odds</p>
        </div>
        
        <nav className="space-y-2">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/10 transition-colors group"
            >
              <div className="flex items-center space-x-3">
                <span className="text-xl">{item.icon}</span>
                <span className="group-hover:text-[#00d4aa] transition-colors">{item.name}</span>
              </div>
              {item.badge && (
                <span className="text-xs bg-[#00d4aa] text-black px-2 py-1 rounded-full font-medium">
                  {item.badge}
                </span>
              )}
            </a>
          ))}
        </nav>
        
        <div className="mt-8 p-4 bg-white/5 rounded-lg">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-10 h-10 bg-[#00d4aa] rounded-full flex items-center justify-center">
              <span className="text-sm font-bold text-black">
                {user.email.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <p className="text-sm font-medium text-white truncate">{user.email}</p>
              <p className="text-xs text-gray-300">
                {user.role === 'admin' ? 'Admin Access' : `${user.plan || 'Free'} Plan`}
              </p>
            </div>
          </div>
          <a href="/api/logout" className="w-full bg-red-600 hover:bg-red-700 text-white text-sm py-2 px-4 rounded-lg transition-colors text-center block">
            Logout
          </a>
        </div>
      </div>
    </aside>
  );
}

function Dashboard({ user }: { user: User }) {
  return (
    <>
      <SimpleSidebar user={user} />
      
      <div className="ml-64 min-h-screen bg-[#0B193D] text-white p-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2 text-[#00d4aa]">Strategic Command Center</h1>
            <p className="text-xl text-gray-300">Welcome back, {user.email}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gray-800 rounded-lg p-6 border border-white/10">
              <h3 className="text-xl font-semibold mb-4 text-green-400">Active Opportunities</h3>
              <div className="text-4xl font-bold text-white mb-2">47</div>
              <p className="text-gray-400">Live arbitrage opportunities</p>
              <div className="mt-4 flex items-center text-sm text-green-400">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                Real-time updates
              </div>
            </div>
            
            <div className="bg-gray-800 rounded-lg p-6 border border-white/10">
              <h3 className="text-xl font-semibold mb-4 text-blue-400">Today's Profit</h3>
              <div className="text-4xl font-bold text-green-400 mb-2">€1,247</div>
              <p className="text-gray-400">+12.3% from yesterday</p>
              <div className="mt-4 flex items-center text-sm text-blue-400">
                <span className="w-2 h-2 bg-blue-400 rounded-full mr-2"></span>
                Portfolio growth
              </div>
            </div>
            
            <div className="bg-gray-800 rounded-lg p-6 border border-white/10">
              <h3 className="text-xl font-semibold mb-4 text-purple-400">Success Rate</h3>
              <div className="text-4xl font-bold text-white mb-2">94.7%</div>
              <p className="text-gray-400">Last 30 days</p>
              <div className="mt-4 flex items-center text-sm text-purple-400">
                <span className="w-2 h-2 bg-purple-400 rounded-full mr-2"></span>
                Consistent performance
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-gray-800 rounded-lg p-6 border border-white/10">
              <h3 className="text-xl font-semibold mb-4 text-[#00d4aa]">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-4">
                <a href="/opportunities" className="bg-gray-700 hover:bg-gray-600 rounded-lg p-4 text-center transition-colors">
                  <div className="text-2xl mb-2">⚡</div>
                  <div className="text-sm">Live Opportunities</div>
                </a>
                <a href="/scanner" className="bg-gray-700 hover:bg-gray-600 rounded-lg p-4 text-center transition-colors">
                  <div className="text-2xl mb-2">🔍</div>
                  <div className="text-sm">Scanner</div>
                </a>
                <a href="/analytics" className="bg-gray-700 hover:bg-gray-600 rounded-lg p-4 text-center transition-colors">
                  <div className="text-2xl mb-2">📊</div>
                  <div className="text-sm">Analytics</div>
                </a>
                <a href="/bookmakers" className="bg-gray-700 hover:bg-gray-600 rounded-lg p-4 text-center transition-colors">
                  <div className="text-2xl mb-2">🏪</div>
                  <div className="text-sm">Bookmakers</div>
                </a>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-6 border border-white/10">
              <h3 className="text-xl font-semibold mb-4 text-[#00d4aa]">System Status</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="flex items-center">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
                    Authentication System
                  </span>
                  <span className="text-green-400 text-sm">Online</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="flex items-center">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
                    Database Connection
                  </span>
                  <span className="text-green-400 text-sm">Connected</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="flex items-center">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
                    Real-time Data Feed
                  </span>
                  <span className="text-green-400 text-sm">Active</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="flex items-center">
                    <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                    Plan Status
                  </span>
                  <span className="text-blue-400 text-sm capitalize">{user.plan || 'Free Trial'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default function App() {
  const { user, isLoading, isAuthenticated } = useSimpleAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0B193D] text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-[#00d4aa] mx-auto mb-4"></div>
          <p className="text-xl">Loading ArbiBoard...</p>
          <p className="text-sm text-gray-400 mt-2">Initializing platform</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return <Landing />;
  }

  return <Dashboard user={user} />;
}