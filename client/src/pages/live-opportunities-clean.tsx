export default function LiveOpportunities() {
  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-white text-2xl font-bold">Speed Trading Floor</h1>
        <p className="text-gray-300 mt-4">High-frequency arbitrage opportunities • Real-time execution</p>
        
        <div className="mt-8 bg-white/5 border border-white/10 rounded-xl p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Live Opportunities</h2>
          <p className="text-gray-300">Opportunities feed loading...</p>
        </div>
      </div>
    </div>
  );
}