// TEST PAGE - Analytics for Standard Plan (€299/month)
export default function TestAnalyticsStandard() {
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
            {/* Portfolio Balance */}
            <div 
              className="p-6 rounded-lg text-center border"
              style={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderColor: 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <div className="w-10 h-10 mx-auto mb-3">
                <svg viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" className="w-10 h-10">
                  <line x1="12" y1="1" x2="12" y2="23"></line>
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                </svg>
              </div>
              <p className="text-white font-bold text-2xl mb-1">€15,847.50</p>
              <p className="text-gray-400 text-sm">Saldo Totale</p>
              <p className="text-green-400 text-xs mt-1">+8.4% questo mese</p>
            </div>

            {/* ROI */}
            <div 
              className="p-6 rounded-lg text-center border"
              style={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderColor: 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <div className="w-10 h-10 mx-auto mb-3">
                <svg viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" className="w-10 h-10">
                  <polyline points="22,7 13.5,15.5 8.5,10.5 2,17"></polyline>
                  <polyline points="16,7 22,7 22,13"></polyline>
                </svg>
              </div>
              <p className="text-white font-bold text-2xl mb-1">14.7%</p>
              <p className="text-gray-400 text-sm">ROI Medio</p>
              <p className="text-blue-400 text-xs mt-1">30 giorni</p>
            </div>

            {/* Win Rate */}
            <div 
              className="p-6 rounded-lg text-center border"
              style={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderColor: 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <div className="w-10 h-10 mx-auto mb-3">
                <svg viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" className="w-10 h-10">
                  <circle cx="12" cy="12" r="10"></circle>
                  <circle cx="12" cy="12" r="6"></circle>
                  <circle cx="12" cy="12" r="2"></circle>
                </svg>
              </div>
              <p className="text-white font-bold text-2xl mb-1">71.8%</p>
              <p className="text-gray-400 text-sm">Win Rate</p>
              <p className="text-yellow-400 text-xs mt-1">Trend +2.3%</p>
            </div>

            {/* Sharpe Ratio */}
            <div 
              className="p-6 rounded-lg text-center border"
              style={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderColor: 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <div className="w-10 h-10 mx-auto mb-3">
                <svg viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="2" className="w-10 h-10">
                  <line x1="18" y1="20" x2="18" y2="10"></line>
                  <line x1="12" y1="20" x2="12" y2="4"></line>
                  <line x1="6" y1="20" x2="6" y2="14"></line>
                </svg>
              </div>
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
            <div 
              className="p-4 rounded-lg border"
              style={{ 
                background: 'linear-gradient(to bottom right, rgba(34, 197, 94, 0.15), rgba(22, 163, 74, 0.08))',
                borderColor: 'rgba(34, 197, 94, 0.3)'
              }}
            >
              <p className="text-white font-semibold">⚽ Calcio</p>
              <p className="text-green-400 font-bold text-lg">18.4%</p>
              <p className="text-gray-300 text-sm">247 bets</p>
            </div>
            <div 
              className="p-4 rounded-lg border"
              style={{ 
                background: 'linear-gradient(to bottom right, rgba(59, 130, 246, 0.15), rgba(37, 99, 235, 0.08))',
                borderColor: 'rgba(59, 130, 246, 0.3)'
              }}
            >
              <p className="text-white font-semibold">🏀 Basket</p>
              <p className="text-blue-400 font-bold text-lg">12.7%</p>
              <p className="text-gray-300 text-sm">163 bets</p>
            </div>
            <div 
              className="p-4 rounded-lg border"
              style={{ 
                background: 'linear-gradient(to bottom right, rgba(245, 158, 11, 0.15), rgba(217, 119, 6, 0.08))',
                borderColor: 'rgba(245, 158, 11, 0.3)'
              }}
            >
              <p className="text-white font-semibold">🎾 Tennis</p>
              <p className="text-yellow-400 font-bold text-lg">15.2%</p>
              <p className="text-gray-300 text-sm">89 bets</p>
            </div>
            <div 
              className="p-4 rounded-lg border"
              style={{ 
                background: 'linear-gradient(to bottom right, rgba(139, 92, 246, 0.15), rgba(124, 58, 237, 0.08))',
                borderColor: 'rgba(139, 92, 246, 0.3)'
              }}
            >
              <p className="text-white font-semibold">🏒 Hockey</p>
              <p className="text-purple-400 font-bold text-lg">9.8%</p>
              <p className="text-gray-300 text-sm">45 bets</p>
            </div>
          </div>
        </div>

        {/* Monthly Trend Analysis */}
        <div 
          className="rounded-xl p-6 border"
          style={{ 
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            borderColor: 'rgba(255, 255, 255, 0.1)'
          }}
        >
          <h3 className="text-white text-lg font-semibold mb-4">Trend Mensile Performance</h3>
          <div className="grid grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-gray-400 text-sm">Settimana 1</p>
              <p className="text-white font-semibold">€1,247</p>
              <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                <div className="bg-green-400 h-2 rounded-full" style={{ width: '80%' }}></div>
              </div>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm">Settimana 2</p>
              <p className="text-white font-semibold">€1,589</p>
              <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                <div className="bg-blue-400 h-2 rounded-full" style={{ width: '95%' }}></div>
              </div>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm">Settimana 3</p>
              <p className="text-white font-semibold">€1,834</p>
              <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                <div className="bg-yellow-400 h-2 rounded-full" style={{ width: '100%' }}></div>
              </div>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm">Settimana 4</p>
              <p className="text-green-400 font-semibold">€2,156</p>
              <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '100%' }}></div>
              </div>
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

        {/* Plan Info */}
        <div 
          className="rounded-xl p-6 border"
          style={{ 
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            borderColor: 'rgba(255, 255, 255, 0.1)'
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-white font-semibold mb-3">Piano Attuale</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Piano:</span>
                  <span className="text-green-400">Standard (€299/mese)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Analytics Level:</span>
                  <span className="text-yellow-400">Avanzate</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Data Retention:</span>
                  <span className="text-green-400">30 giorni</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Funzioni Disponibili</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">ROI per Sport:</span>
                  <span className="text-green-400">✓</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Trend Analysis:</span>
                  <span className="text-green-400">✓</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Heatmap Avanzata:</span>
                  <span className="text-red-400">✗ (Premium)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}