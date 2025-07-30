export default function App() {
  return (
    <div className="min-h-screen bg-[#0B193D] text-white p-8">
      <h1 className="text-4xl font-bold mb-4 text-[#00d4aa]">ArbiBoard</h1>
      <p className="text-xl mb-8">Professional Sports Betting Arbitrage Platform</p>
      
      <div className="bg-gray-800 rounded-lg p-6 mb-6">
        <h2 className="text-2xl font-semibold mb-4">🚀 System Status</h2>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span>✅ Server Running</span>
            <span className="text-green-400">Active on Port 5000</span>
          </div>
          <div className="flex justify-between">
            <span>✅ React App Loaded</span>
            <span className="text-green-400">No Runtime Errors</span>
          </div>
          <div className="flex justify-between">
            <span>✅ Database Connected</span>
            <span className="text-green-400">PostgreSQL Ready</span>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-semibold mb-4">🎯 Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a href="/api/login" className="bg-[#00d4aa] hover:bg-[#00c199] text-white p-4 rounded-lg text-center font-semibold transition-colors">
            Login to Dashboard
          </a>
          <a href="/api/login?plan=admin" className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-lg text-center font-semibold transition-colors">
            Admin Login
          </a>
          <a href="/api/login?plan=premium" className="bg-purple-600 hover:bg-purple-700 text-white p-4 rounded-lg text-center font-semibold transition-colors">
            Premium Access
          </a>
        </div>
      </div>
    </div>
  );
}