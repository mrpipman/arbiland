// Analytics for Basics Plan (€99/month) - Inline version
export default function AnalyticsBasicsInline() {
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
            <div 
              className="p-6 rounded-lg text-center border"
              style={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderColor: 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <p className="text-white font-bold text-2xl mb-1">€8,247.50</p>
              <p className="text-gray-400 text-sm">Saldo Totale</p>
            </div>

            <div 
              className="p-6 rounded-lg text-center border"
              style={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderColor: 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <p className="text-white font-bold text-2xl mb-1">64.2%</p>
              <p className="text-gray-400 text-sm">Win Rate</p>
            </div>

            <div 
              className="p-6 rounded-lg text-center border"
              style={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderColor: 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <p className="text-white font-bold text-2xl mb-1">23</p>
              <p className="text-gray-400 text-sm">Opportunità Live</p>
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
      </div>
    </div>
  );
}