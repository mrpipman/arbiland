export default function DashboardSimple() {
  return (
    <div className="min-h-screen bg-[#0B193D] text-white p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">🚀 ArbiBoard Dashboard</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4 text-green-400">Active Opportunities</h2>
            <div className="text-3xl font-bold text-white">47</div>
            <p className="text-gray-400">Live arbitrage opportunities</p>
          </div>
          
          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4 text-blue-400">Today's Profit</h2>
            <div className="text-3xl font-bold text-green-400">€1,247</div>
            <p className="text-gray-400">+12.3% from yesterday</p>
          </div>
          
          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4 text-purple-400">Success Rate</h2>
            <div className="text-3xl font-bold text-white">94.7%</div>
            <p className="text-gray-400">Last 30 days</p>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 text-yellow-400">Quick Navigation</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <a href="/opportunities" className="bg-gray-700 hover:bg-gray-600 rounded-lg p-4 text-center transition-colors">
              <div className="text-2xl mb-2">⚡</div>
              <div>Live Opportunities</div>
            </a>
            <a href="/bookmakers" className="bg-gray-700 hover:bg-gray-600 rounded-lg p-4 text-center transition-colors">
              <div className="text-2xl mb-2">🏪</div>
              <div>Bookmakers</div>
            </a>
            <a href="/analytics" className="bg-gray-700 hover:bg-gray-600 rounded-lg p-4 text-center transition-colors">
              <div className="text-2xl mb-2">📊</div>
              <div>Analytics</div>
            </a>
            <a href="/settings" className="bg-gray-700 hover:bg-gray-600 rounded-lg p-4 text-center transition-colors">
              <div className="text-2xl mb-2">⚙️</div>
              <div>Settings</div>
            </a>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4 text-red-400">System Status</h2>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>✅ Authentication System</span>
              <span className="text-green-400">Working</span>
            </div>
            <div className="flex justify-between">
              <span>✅ Database</span>
              <span className="text-green-400">Connected</span>
            </div>
            <div className="flex justify-between">
              <span>✅ Real-time Data</span>
              <span className="text-green-400">Active</span>
            </div>
            <div className="flex justify-between">
              <span>✅ Test Pages</span>
              <span className="text-green-400">Functional</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}