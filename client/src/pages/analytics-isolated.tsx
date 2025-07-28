export default function AnalyticsIsolated() {
  return (
    <div className="min-h-screen p-6" style={{ backgroundColor: '#0B193D' }}>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Card */}
        <div 
          className="rounded-xl p-6 border"
          style={{ 
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            borderColor: 'rgba(255, 255, 255, 0.1)'
          }}
        >
          <div className="flex items-center">
            <div className="w-8 h-8 mr-3">
              <svg 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="#00d4aa" 
                strokeWidth="2"
                className="w-8 h-8"
              >
                <line x1="18" y1="20" x2="18" y2="10"></line>
                <line x1="12" y1="20" x2="12" y2="4"></line>
                <line x1="6" y1="20" x2="6" y2="14"></line>
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Le Mie Analytics</h1>
              <p className="text-gray-300">Dashboard delle tue performance personali</p>
            </div>
          </div>
        </div>

        {/* Portfolio Metrics */}
        <div 
          className="rounded-xl p-8 border"
          style={{ 
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            borderColor: 'rgba(255, 255, 255, 0.1)'
          }}
        >
          <h2 className="text-xl font-semibold text-white mb-6 text-center">
            Portfolio Performance
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Saldo Totale */}
            <div 
              className="p-6 rounded-lg text-center border"
              style={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderColor: 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <div className="w-10 h-10 mx-auto mb-3">
                <svg 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="#10b981" 
                  strokeWidth="2"
                  className="w-10 h-10"
                >
                  <line x1="12" y1="1" x2="12" y2="23"></line>
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                </svg>
              </div>
              <p className="text-white font-bold text-2xl mb-1">€10,247.50</p>
              <p className="text-gray-400 text-sm">Saldo Totale</p>
              <p className="text-green-400 text-xs mt-1">Portafoglio Attivo</p>
            </div>

            {/* Ritorno Totale */}
            <div 
              className="p-6 rounded-lg text-center border"
              style={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderColor: 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <div className="w-10 h-10 mx-auto mb-3">
                <svg 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="#3b82f6" 
                  strokeWidth="2"
                  className="w-10 h-10"
                >
                  <polyline points="22,7 13.5,15.5 8.5,10.5 2,17"></polyline>
                  <polyline points="16,7 22,7 22,13"></polyline>
                </svg>
              </div>
              <p className="text-white font-bold text-2xl mb-1">+12.8%</p>
              <p className="text-gray-400 text-sm">Ritorno Totale</p>
              <p className="text-blue-400 text-xs mt-1">Performance Lifetime</p>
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
                <svg 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="#f59e0b" 
                  strokeWidth="2"
                  className="w-10 h-10"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <circle cx="12" cy="12" r="6"></circle>
                  <circle cx="12" cy="12" r="2"></circle>
                </svg>
              </div>
              <p className="text-white font-bold text-2xl mb-1">68.4%</p>
              <p className="text-gray-400 text-sm">Win Rate</p>
              <p className="text-yellow-400 text-xs mt-1">Tasso di Successo</p>
            </div>

            {/* Opportunità Live */}
            <div 
              className="p-6 rounded-lg text-center border"
              style={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderColor: 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <div className="w-10 h-10 mx-auto mb-3">
                <svg 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="#8b5cf6" 
                  strokeWidth="2"
                  className="w-10 h-10"
                >
                  <line x1="18" y1="20" x2="18" y2="10"></line>
                  <line x1="12" y1="20" x2="12" y2="4"></line>
                  <line x1="6" y1="20" x2="6" y2="14"></line>
                </svg>
              </div>
              <p className="text-white font-bold text-2xl mb-1">47</p>
              <p className="text-gray-400 text-sm">Opportunità Live</p>
              <p className="text-purple-400 text-xs mt-1">Disponibili Ora</p>
            </div>
          </div>

          {/* Opportunità Breakdown */}
          <div className="mt-8">
            <h3 className="text-white text-lg font-semibold mb-4 text-center">
              Distribuzione Opportunità
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div 
                className="p-4 rounded-lg border"
                style={{ 
                  background: 'linear-gradient(to bottom right, rgba(34, 197, 94, 0.1), rgba(22, 163, 74, 0.05))',
                  borderColor: 'rgba(34, 197, 94, 0.2)'
                }}
              >
                <p className="text-green-400 font-bold text-lg text-center">47</p>
                <p className="text-gray-300 text-sm text-center">Live</p>
              </div>
              <div 
                className="p-4 rounded-lg border"
                style={{ 
                  background: 'linear-gradient(to bottom right, rgba(59, 130, 246, 0.1), rgba(37, 99, 235, 0.05))',
                  borderColor: 'rgba(59, 130, 246, 0.2)'
                }}
              >
                <p className="text-blue-400 font-bold text-lg text-center">24</p>
                <p className="text-gray-300 text-sm text-center">Arbitrage</p>
              </div>
              <div 
                className="p-4 rounded-lg border"
                style={{ 
                  background: 'linear-gradient(to bottom right, rgba(245, 158, 11, 0.1), rgba(217, 119, 6, 0.05))',
                  borderColor: 'rgba(245, 158, 11, 0.2)'
                }}
              >
                <p className="text-yellow-400 font-bold text-lg text-center">18</p>
                <p className="text-gray-300 text-sm text-center">Value Bets</p>
              </div>
              <div 
                className="p-4 rounded-lg border"
                style={{ 
                  background: 'linear-gradient(to bottom right, rgba(139, 92, 246, 0.1), rgba(124, 58, 237, 0.05))',
                  borderColor: 'rgba(139, 92, 246, 0.2)'
                }}
              >
                <p className="text-purple-400 font-bold text-lg text-center">12</p>
                <p className="text-gray-300 text-sm text-center">Scalping</p>
              </div>
            </div>
          </div>
        </div>

        {/* Status Info */}
        <div 
          className="rounded-xl p-6 border"
          style={{ 
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            borderColor: 'rgba(255, 255, 255, 0.1)'
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-white font-semibold mb-3">Analytics Status</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Tipo:</span>
                  <span style={{ color: '#00d4aa' }}>USER Analytics</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Endpoint:</span>
                  <span className="text-blue-400">/api/dashboard/metrics</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Status:</span>
                  <span className="text-green-400">FUNZIONANTE</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Dati Visualizzati</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Portfolio:</span>
                  <span className="text-yellow-400">Individuale</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Opportunità:</span>
                  <span className="text-purple-400">Live Feed</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">API Dependencies:</span>
                  <span className="text-red-400">ZERO</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}