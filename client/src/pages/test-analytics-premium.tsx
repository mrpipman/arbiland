// TEST PAGE - Analytics for Premium Plan (€599/month)
export default function TestAnalyticsPremium() {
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
              <h1 className="text-2xl font-bold text-white">Analytics - Premium Plan</h1>
              <p className="text-gray-300">Dashboard complete con ML predictions e analisi avanzate (€599/mese)</p>
            </div>
            <div className="px-3 py-1 bg-purple-500/20 border border-purple-500/30 rounded-lg">
              <span className="text-purple-400 text-sm font-medium">PREMIUM</span>
            </div>
          </div>
        </div>

        {/* Complete Metrics Suite */}
        <div 
          className="rounded-xl p-8 border"
          style={{ 
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            borderColor: 'rgba(255, 255, 255, 0.1)'
          }}
        >
          <h2 className="text-xl font-semibold text-white mb-6">Suite Completa Metriche</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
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
              <p className="text-white font-bold text-xl mb-1">€47,284.60</p>
              <p className="text-gray-400 text-xs">Portfolio Totale</p>
              <p className="text-green-400 text-xs mt-1">+18.7% YTD</p>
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
              <p className="text-white font-bold text-xl mb-1">21.4%</p>
              <p className="text-gray-400 text-xs">ROI Medio</p>
              <p className="text-blue-400 text-xs mt-1">90 giorni</p>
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
                <svg viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" className="w-10 h-10">
                  <circle cx="12" cy="12" r="10"></circle>
                  <circle cx="12" cy="12" r="6"></circle>
                  <circle cx="12" cy="12" r="2"></circle>
                </svg>
              </div>
              <p className="text-white font-bold text-xl mb-1">2.47</p>
              <p className="text-gray-400 text-xs">Sharpe Ratio</p>
              <p className="text-yellow-400 text-xs mt-1">Ottimo</p>
            </div>

            {/* Max Drawdown */}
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
              <p className="text-white font-bold text-xl mb-1">-3.2%</p>
              <p className="text-gray-400 text-xs">Max Drawdown</p>
              <p className="text-purple-400 text-xs mt-1">Basso rischio</p>
            </div>

            {/* Kelly Criterion */}
            <div 
              className="p-6 rounded-lg text-center border"
              style={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderColor: 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <div className="w-10 h-10 mx-auto mb-3">
                <svg viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" className="w-10 h-10">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
                </svg>
              </div>
              <p className="text-white font-bold text-xl mb-1">0.27</p>
              <p className="text-gray-400 text-xs">Kelly %</p>
              <p className="text-red-400 text-xs mt-1">Ottimale</p>
            </div>
          </div>
        </div>

        {/* Advanced Heatmap */}
        <div 
          className="rounded-xl p-6 border"
          style={{ 
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            borderColor: 'rgba(255, 255, 255, 0.1)'
          }}
        >
          <h3 className="text-white text-lg font-semibold mb-4">ROI Heatmap per Bookmaker & Sport</h3>
          <div className="grid grid-cols-6 gap-2 text-xs">
            {/* Header */}
            <div className="text-gray-400 font-semibold">Bookmaker</div>
            <div className="text-gray-400 font-semibold text-center">Calcio</div>
            <div className="text-gray-400 font-semibold text-center">Basket</div>
            <div className="text-gray-400 font-semibold text-center">Tennis</div>
            <div className="text-gray-400 font-semibold text-center">Hockey</div>
            <div className="text-gray-400 font-semibold text-center">Media</div>
            
            {/* Bet365 */}
            <div className="text-white">Bet365</div>
            <div className="text-center p-2 rounded" style={{ backgroundColor: 'rgba(34, 197, 94, 0.3)' }}>24.1%</div>
            <div className="text-center p-2 rounded" style={{ backgroundColor: 'rgba(59, 130, 246, 0.3)' }}>18.7%</div>
            <div className="text-center p-2 rounded" style={{ backgroundColor: 'rgba(245, 158, 11, 0.3)' }}>21.3%</div>
            <div className="text-center p-2 rounded" style={{ backgroundColor: 'rgba(139, 92, 246, 0.3)' }}>15.2%</div>
            <div className="text-white text-center font-semibold">19.8%</div>
            
            {/* Pinnacle */}
            <div className="text-white">Pinnacle</div>
            <div className="text-center p-2 rounded" style={{ backgroundColor: 'rgba(34, 197, 94, 0.4)' }}>26.8%</div>
            <div className="text-center p-2 rounded" style={{ backgroundColor: 'rgba(59, 130, 246, 0.2)' }}>14.2%</div>
            <div className="text-center p-2 rounded" style={{ backgroundColor: 'rgba(245, 158, 11, 0.4)' }}>23.7%</div>
            <div className="text-center p-2 rounded" style={{ backgroundColor: 'rgba(139, 92, 246, 0.4)' }}>22.1%</div>
            <div className="text-white text-center font-semibold">21.7%</div>
            
            {/* 1xBet */}
            <div className="text-white">1xBet</div>
            <div className="text-center p-2 rounded" style={{ backgroundColor: 'rgba(34, 197, 94, 0.2)' }}>16.4%</div>
            <div className="text-center p-2 rounded" style={{ backgroundColor: 'rgba(59, 130, 246, 0.4)' }}>25.3%</div>
            <div className="text-center p-2 rounded" style={{ backgroundColor: 'rgba(245, 158, 11, 0.2)' }}>12.8%</div>
            <div className="text-center p-2 rounded" style={{ backgroundColor: 'rgba(139, 92, 246, 0.2)' }}>13.6%</div>
            <div className="text-white text-center font-semibold">17.0%</div>
          </div>
        </div>

        {/* ML Predictions - Premium Only */}
        <div 
          className="rounded-xl p-6 border"
          style={{ 
            background: 'linear-gradient(to right, rgba(139, 92, 246, 0.1), rgba(124, 58, 237, 0.05))',
            borderColor: 'rgba(139, 92, 246, 0.2)'
          }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white text-lg font-semibold">ML Predictions Engine</h3>
            <div className="px-2 py-1 bg-purple-500/20 border border-purple-500/30 rounded text-purple-400 text-xs">
              AI POWERED
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-white/5 rounded-lg">
              <h4 className="text-purple-400 font-semibold mb-2">Prossima Opportunità</h4>
              <p className="text-white text-sm">Liverpool vs Arsenal</p>
              <p className="text-gray-400 text-xs mb-2">Over 2.5 Goals</p>
              <div className="flex justify-between">
                <span className="text-green-400 text-sm">Probabilità: 87.3%</span>
                <span className="text-yellow-400 text-sm">ROI: 24.6%</span>
              </div>
            </div>
            
            <div className="p-4 bg-white/5 rounded-lg">
              <h4 className="text-purple-400 font-semibold mb-2">Value Bet Alert</h4>
              <p className="text-white text-sm">Lakers vs Warriors</p>
              <p className="text-gray-400 text-xs mb-2">Warriors +5.5</p>
              <div className="flex justify-between">
                <span className="text-green-400 text-sm">Edge: 12.8%</span>
                <span className="text-blue-400 text-sm">Kelly: 0.15</span>
              </div>
            </div>
            
            <div className="p-4 bg-white/5 rounded-lg">
              <h4 className="text-purple-400 font-semibold mb-2">Market Inefficiency</h4>
              <p className="text-white text-sm">Djokovic vs Nadal</p>
              <p className="text-gray-400 text-xs mb-2">Set Betting</p>
              <div className="flex justify-between">
                <span className="text-red-400 text-sm">Risk: Basso</span>
                <span className="text-green-400 text-sm">Profit: €847</span>
              </div>
            </div>
          </div>
        </div>

        {/* Advanced Portfolio Analysis */}
        <div 
          className="rounded-xl p-6 border"
          style={{ 
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            borderColor: 'rgba(255, 255, 255, 0.1)'
          }}
        >
          <h3 className="text-white text-lg font-semibold mb-4">Analisi Portfolio Avanzata</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-gray-400 text-sm">VAR (95%)</p>
              <p className="text-red-400 font-bold">-€1,247</p>
              <p className="text-gray-500 text-xs">Daily risk</p>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm">Beta</p>
              <p className="text-blue-400 font-bold">0.84</p>
              <p className="text-gray-500 text-xs">vs Market</p>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm">Alpha</p>
              <p className="text-green-400 font-bold">8.7%</p>
              <p className="text-gray-500 text-xs">Annualizzato</p>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm">Info Ratio</p>
              <p className="text-purple-400 font-bold">1.94</p>
              <p className="text-gray-500 text-xs">Eccellente</p>
            </div>
          </div>
        </div>

        {/* No Upgrade Needed - You're at Premium! */}
        <div 
          className="rounded-xl p-6 border"
          style={{ 
            background: 'linear-gradient(to right, rgba(34, 197, 94, 0.15), rgba(22, 163, 74, 0.08))',
            borderColor: 'rgba(34, 197, 94, 0.3)'
          }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-white font-semibold mb-2">🏆 Piano Premium Attivato</h4>
              <p className="text-gray-300 text-sm">Hai accesso a tutte le funzioni analytics avanzate e ML predictions</p>
            </div>
            <div className="px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-lg">
              <span className="text-green-400 font-semibold">PREMIUM ACTIVE</span>
            </div>
          </div>
        </div>

        {/* Premium Plan Features */}
        <div 
          className="rounded-xl p-6 border"
          style={{ 
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            borderColor: 'rgba(255, 255, 255, 0.1)'
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-white font-semibold mb-3">Piano Premium Features</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Piano:</span>
                  <span className="text-purple-400">Premium (€599/mese)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Data Retention:</span>
                  <span className="text-green-400">1 anno</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">ML Predictions:</span>
                  <span className="text-green-400">Illimitate</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Funzioni Esclusive</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">ROI Heatmap Avanzata:</span>
                  <span className="text-green-400">✓</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">ML Engine:</span>
                  <span className="text-green-400">✓</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Portfolio Analytics:</span>
                  <span className="text-green-400">✓</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}