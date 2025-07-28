// Analytics for Premium Plan (€599/month) - Inline version
export default function AnalyticsPremiumInline() {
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
            <div 
              className="p-6 rounded-lg text-center border"
              style={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderColor: 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <p className="text-white font-bold text-xl mb-1">€47,284.60</p>
              <p className="text-gray-400 text-xs">Portfolio Totale</p>
              <p className="text-green-400 text-xs mt-1">+18.7% YTD</p>
            </div>

            <div 
              className="p-6 rounded-lg text-center border"
              style={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderColor: 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <p className="text-white font-bold text-xl mb-1">21.4%</p>
              <p className="text-gray-400 text-xs">ROI Medio</p>
              <p className="text-blue-400 text-xs mt-1">90 giorni</p>
            </div>

            <div 
              className="p-6 rounded-lg text-center border"
              style={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderColor: 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <p className="text-white font-bold text-xl mb-1">2.47</p>
              <p className="text-gray-400 text-xs">Sharpe Ratio</p>
              <p className="text-yellow-400 text-xs mt-1">Ottimo</p>
            </div>

            <div 
              className="p-6 rounded-lg text-center border"
              style={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderColor: 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <p className="text-white font-bold text-xl mb-1">-3.2%</p>
              <p className="text-gray-400 text-xs">Max Drawdown</p>
              <p className="text-purple-400 text-xs mt-1">Basso rischio</p>
            </div>

            <div 
              className="p-6 rounded-lg text-center border"
              style={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderColor: 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <p className="text-white font-bold text-xl mb-1">0.27</p>
              <p className="text-gray-400 text-xs">Kelly %</p>
              <p className="text-red-400 text-xs mt-1">Ottimale</p>
            </div>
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

        {/* Premium Active */}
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
      </div>
    </div>
  );
}