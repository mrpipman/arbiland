export default function Analytics() {
  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white/5 border border-white/10 rounded-xl p-6">
          <h1 className="text-2xl font-bold text-white mb-4">Analytics Dashboard</h1>
          <p className="text-gray-300">Performance tracking • ROI analysis • Statistical insights</p>
          
          <div className="mt-6 grid grid-cols-4 gap-4">
            <div className="bg-white/5 rounded-lg p-4">
              <div className="text-gray-400 text-sm">Total Profit</div>
              <div className="text-2xl font-bold text-green-400">€32,847</div>
            </div>
            <div className="bg-white/5 rounded-lg p-4">
              <div className="text-gray-400 text-sm">Win Rate</div>
              <div className="text-2xl font-bold text-blue-400">69.7%</div>
            </div>
            <div className="bg-white/5 rounded-lg p-4">
              <div className="text-gray-400 text-sm">ROI</div>
              <div className="text-2xl font-bold text-yellow-400">7.6%</div>
            </div>
            <div className="bg-white/5 rounded-lg p-4">
              <div className="text-gray-400 text-sm">Total Bets</div>
              <div className="text-2xl font-bold text-purple-400">1,247</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}