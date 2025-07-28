// Analytics for Standard Plan (€299/month) - Inline version
export default function AnalyticsStandardInline() {
  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div 
          className="rounded-xl p-6 border"
          style={{ 
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            borderColor: 'rgba(255, 255, 255, 0.1)'
          }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">Analytics - Standard Plan</h1>
              <p className="text-gray-300">Dashboard avanzate con ROI e trend analysis (€299/mese)</p>
            </div>
            <div className="px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-lg">
              <span className="text-green-400 text-sm font-medium">STANDARD</span>
            </div>
          </div>
        </div>

        {/* Enhanced Metrics */}
        <div 
          className="rounded-xl p-8 border"
          style={{ 
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            borderColor: 'rgba(255, 255, 255, 0.1)'
          }}
        >
          <h2 className="text-xl font-semibold text-white mb-6">Metriche Avanzate</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div 
              className="p-6 rounded-lg text-center border"
              style={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderColor: 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <p className="text-white font-bold text-2xl mb-1">€15,847.50</p>
              <p className="text-gray-400 text-sm">Saldo Totale</p>
              <p className="text-green-400 text-xs mt-1">+8.4% questo mese</p>
            </div>

            <div 
              className="p-6 rounded-lg text-center border"
              style={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderColor: 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <p className="text-white font-bold text-2xl mb-1">14.7%</p>
              <p className="text-gray-400 text-sm">ROI Medio</p>
              <p className="text-blue-400 text-xs mt-1">30 giorni</p>
            </div>

            <div 
              className="p-6 rounded-lg text-center border"
              style={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderColor: 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <p className="text-white font-bold text-2xl mb-1">71.8%</p>
              <p className="text-gray-400 text-sm">Win Rate</p>
              <p className="text-yellow-400 text-xs mt-1">Trend +2.3%</p>
            </div>

            <div 
              className="p-6 rounded-lg text-center border"
              style={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderColor: 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <p className="text-white font-bold text-2xl mb-1">1.84</p>
              <p className="text-gray-400 text-sm">Sharpe Ratio</p>
              <p className="text-purple-400 text-xs mt-1">Eccellente</p>
            </div>
          </div>
        </div>

        {/* ROI by Sport - Standard Feature */}
        <div 
          className="rounded-xl p-6 border"
          style={{ 
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            borderColor: 'rgba(255, 255, 255, 0.1)'
          }}
        >
          <h3 className="text-white text-lg font-semibold mb-4">ROI per Sport (30 giorni)</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-lg border" style={{ backgroundColor: 'rgba(34, 197, 94, 0.15)', borderColor: 'rgba(34, 197, 94, 0.3)' }}>
              <p className="text-white font-semibold">⚽ Calcio</p>
              <p className="text-green-400 font-bold text-lg">18.4%</p>
              <p className="text-gray-300 text-sm">247 bets</p>
            </div>
            <div className="p-4 rounded-lg border" style={{ backgroundColor: 'rgba(59, 130, 246, 0.15)', borderColor: 'rgba(59, 130, 246, 0.3)' }}>
              <p className="text-white font-semibold">🏀 Basket</p>
              <p className="text-blue-400 font-bold text-lg">12.7%</p>
              <p className="text-gray-300 text-sm">163 bets</p>
            </div>
            <div className="p-4 rounded-lg border" style={{ backgroundColor: 'rgba(245, 158, 11, 0.15)', borderColor: 'rgba(245, 158, 11, 0.3)' }}>
              <p className="text-white font-semibold">🎾 Tennis</p>
              <p className="text-yellow-400 font-bold text-lg">15.2%</p>
              <p className="text-gray-300 text-sm">89 bets</p>
            </div>
            <div className="p-4 rounded-lg border" style={{ backgroundColor: 'rgba(139, 92, 246, 0.15)', borderColor: 'rgba(139, 92, 246, 0.3)' }}>
              <p className="text-white font-semibold">🏒 Hockey</p>
              <p className="text-purple-400 font-bold text-lg">9.8%</p>
              <p className="text-gray-300 text-sm">45 bets</p>
            </div>
          </div>
        </div>

        {/* Premium Upgrade */}
        <div 
          className="rounded-xl p-6 border"
          style={{ 
            background: 'linear-gradient(to right, rgba(0, 212, 170, 0.15), rgba(0, 212, 170, 0.08))',
            borderColor: 'rgba(0, 212, 170, 0.3)'
          }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-white font-semibold mb-2">Sblocca Analytics Complete</h4>
              <p className="text-gray-300 text-sm">Passa a Premium per heatmaps avanzate, analisi bookmaker e previsioni ML</p>
            </div>
            <button className="px-4 py-2 bg-[#00d4aa] text-black font-semibold rounded-lg hover:bg-[#00c49a]">
              Upgrade → Premium
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}