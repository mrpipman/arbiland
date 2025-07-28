// TEST PAGE - Analytics for Basics Plan (€99/month)
export default function TestAnalyticsBasics() {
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
              <h1 className="text-2xl font-bold text-white">Analytics - Basics Plan</h1>
              <p className="text-gray-300">Dashboard performance essenziali (€99/mese)</p>
            </div>
            <div className="px-3 py-1 bg-blue-500/20 border border-blue-500/30 rounded-lg">
              <span className="text-blue-400 text-sm font-medium">BASICS</span>
            </div>
          </div>
        </div>

        {/* Essential Metrics Only */}
        <div 
          className="rounded-xl p-8 border"
          style={{ 
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            borderColor: 'rgba(255, 255, 255, 0.1)'
          }}
        >
          <h2 className="text-xl font-semibold text-white mb-6">Metriche Essenziali</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
              <p className="text-white font-bold text-2xl mb-1">€8,247.50</p>
              <p className="text-gray-400 text-sm">Saldo Totale</p>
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
              <p className="text-white font-bold text-2xl mb-1">64.2%</p>
              <p className="text-gray-400 text-sm">Win Rate</p>
            </div>

            {/* Live Opportunities */}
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
              <p className="text-white font-bold text-2xl mb-1">23</p>
              <p className="text-gray-400 text-sm">Opportunità Live</p>
            </div>
          </div>
        </div>

        {/* Simple Performance Overview */}
        <div 
          className="rounded-xl p-6 border"
          style={{ 
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            borderColor: 'rgba(255, 255, 255, 0.1)'
          }}
        >
          <h3 className="text-white text-lg font-semibold mb-4">Performance Ultimi 7 Giorni</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-gray-400 text-sm">Lunedì</p>
              <p className="text-white font-semibold">+€124</p>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm">Martedì</p>
              <p className="text-white font-semibold">+€89</p>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm">Mercoledì</p>
              <p className="text-white font-semibold">+€156</p>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm">Oggi</p>
              <p className="text-green-400 font-semibold">+€203</p>
            </div>
          </div>
        </div>

        {/* Upgrade Prompts */}
        <div 
          className="rounded-xl p-6 border"
          style={{ 
            background: 'linear-gradient(to right, rgba(0, 212, 170, 0.1), rgba(0, 212, 170, 0.05))',
            borderColor: 'rgba(0, 212, 170, 0.2)'
          }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-white font-semibold mb-2">Sblocca Analytics Avanzate</h4>
              <p className="text-gray-300 text-sm">Passa a Standard per analisi ROI, breakdown sport e trend temporali</p>
            </div>
            <button className="px-4 py-2 bg-[#00d4aa] text-black font-semibold rounded-lg hover:bg-[#00c49a]">
              Upgrade → Standard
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
                  <span className="text-blue-400">Basics (€99/mese)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Analytics Level:</span>
                  <span className="text-yellow-400">Essenziali</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Data Retention:</span>
                  <span className="text-green-400">7 giorni</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Funzioni Disponibili</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Portfolio Overview:</span>
                  <span className="text-green-400">✓</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Performance Settimanale:</span>
                  <span className="text-green-400">✓</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">ROI Heatmap:</span>
                  <span className="text-red-400">✗ (Standard+)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}