export default function Analytics() {
  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="bg-white/5 border border-white/10 rounded-xl p-6 shadow-lg backdrop-blur-sm">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-8 h-8 bg-[#00d4aa] rounded-lg flex items-center justify-center">
              <span className="text-black font-bold">A</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Analytics Dashboard</h1>
              <p className="text-gray-300">Performance tracking • ROI analysis • Statistical insights</p>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 shadow-lg backdrop-blur-sm">
            <div className="text-gray-400 text-sm mb-2">Total Profit</div>
            <div className="text-2xl font-bold text-green-400 mb-1">€32,847</div>
            <div className="text-green-400 text-sm">+12.4% this month</div>
          </div>
          
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 shadow-lg backdrop-blur-sm">
            <div className="text-gray-400 text-sm mb-2">Win Rate</div>
            <div className="text-2xl font-bold text-blue-400 mb-1">69.7%</div>
            <div className="text-blue-400 text-sm">+2.1% vs last month</div>
          </div>
          
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 shadow-lg backdrop-blur-sm">
            <div className="text-gray-400 text-sm mb-2">Average ROI</div>
            <div className="text-2xl font-bold text-yellow-400 mb-1">7.6%</div>
            <div className="text-yellow-400 text-sm">Above benchmark</div>
          </div>
          
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 shadow-lg backdrop-blur-sm">
            <div className="text-gray-400 text-sm mb-2">Total Bets</div>
            <div className="text-2xl font-bold text-purple-400 mb-1">1,247</div>
            <div className="text-purple-400 text-sm">47 this week</div>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-xl p-6 shadow-lg backdrop-blur-sm">
          <h2 className="text-xl font-bold text-white mb-4">Performance Trends</h2>
          <div className="h-64 bg-white/5 rounded-lg border border-white/10 flex items-center justify-center">
            <div className="text-center">
              <div className="text-gray-400 mb-2">Performance Chart</div>
              <div className="text-green-400">📈 Upward trend detected</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 shadow-lg backdrop-blur-sm">
            <h3 className="text-lg font-bold text-white mb-4">Sport Breakdown</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Football</span>
                <span className="text-green-400 font-semibold">€18,420</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Basketball</span>
                <span className="text-green-400 font-semibold">€8,730</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Tennis</span>
                <span className="text-green-400 font-semibold">€5,697</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 shadow-lg backdrop-blur-sm">
            <h3 className="text-lg font-bold text-white mb-4">Advanced Metrics</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Sharpe Ratio</span>
                <span className="text-blue-400 font-semibold">1.65</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Profit Factor</span>
                <span className="text-yellow-400 font-semibold">94.2%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Avg Stake</span>
                <span className="text-purple-400 font-semibold">€394</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}