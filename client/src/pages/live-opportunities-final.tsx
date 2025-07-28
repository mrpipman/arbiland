export default function LiveOpportunities() {
  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-white text-2xl font-bold">Speed Trading Floor</h1>
        <p className="text-gray-300 mt-4">High-frequency arbitrage opportunities • Real-time execution</p>
        
        <div className="mt-8 bg-white/5 border border-white/10 rounded-xl p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Live Opportunities</h2>
          <p className="text-gray-300">Opportunities feed loading...</p>
          
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-white/5 border border-white/10 rounded-lg p-4">
              <div className="text-green-400 font-semibold">Tennis • Live</div>
              <div className="text-white font-medium mt-2">Djokovic vs Alcaraz</div>
              <div className="text-[#00d4aa] text-xl font-bold mt-2">+6.8% Profit</div>
            </div>
            
            <div className="bg-white/5 border border-white/10 rounded-lg p-4">
              <div className="text-yellow-400 font-semibold">Basketball • Q3</div>
              <div className="text-white font-medium mt-2">Lakers vs Warriors</div>
              <div className="text-[#00d4aa] text-xl font-bold mt-2">+4.1% Profit</div>
            </div>
            
            <div className="bg-white/5 border border-white/10 rounded-lg p-4">
              <div className="text-blue-400 font-semibold">Football • Live</div>
              <div className="text-white font-medium mt-2">Man City vs Liverpool</div>
              <div className="text-[#00d4aa] text-xl font-bold mt-2">+5.3% Profit</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}