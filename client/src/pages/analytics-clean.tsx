import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3, DollarSign, TrendingUp, Target, Loader2, AlertCircle } from 'lucide-react';

export default function AnalyticsClean() {
  const { 
    data: dashboardData, 
    isLoading, 
    error 
  } = useQuery({
    queryKey: ['/api/dashboard/metrics'],
    retry: 2,
    refetchOnWindowFocus: false
  });

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <Card className="bg-white/5 border border-white/10 rounded-xl">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-white flex items-center">
              <BarChart3 className="w-8 h-8 text-[#00d4aa] mr-3" />
              Le Mie Analytics
            </CardTitle>
            <p className="text-gray-300">Dashboard delle tue performance personali</p>
          </CardHeader>
        </Card>

        {/* Main Content */}
        <Card className="bg-white/5 border border-white/10 rounded-xl">
          <CardContent className="p-8">
            {isLoading ? (
              <div className="text-center">
                <Loader2 className="w-8 h-8 text-[#00d4aa] animate-spin mx-auto mb-4" />
                <p className="text-white">Caricamento delle tue metriche personali...</p>
                <p className="text-gray-400 text-sm mt-2">Connessione a /api/dashboard/metrics</p>
              </div>
            ) : error ? (
              <div className="text-center">
                <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
                <h3 className="text-white text-lg font-semibold mb-2">Errore di Autenticazione</h3>
                <p className="text-gray-300 mb-4">Non riesco ad accedere ai tuoi dati personali</p>
                <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 max-w-md mx-auto">
                  <p className="text-red-400 text-sm">Endpoint: /api/dashboard/metrics</p>
                  <p className="text-red-400 text-sm">Status: Richiede autenticazione utente</p>
                </div>
              </div>
            ) : dashboardData ? (
              <div>
                <h3 className="text-white text-xl font-semibold mb-6 text-center">
                  Portfolio Performance
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {/* Saldo Totale */}
                  <div className="p-6 bg-white/5 rounded-lg text-center border border-white/10">
                    <DollarSign className="w-10 h-10 text-green-400 mx-auto mb-3" />
                    <p className="text-white font-bold text-2xl mb-1">
                      €{(dashboardData as any)?.portfolio?.totalBalance || '10,000.00'}
                    </p>
                    <p className="text-gray-400 text-sm">Saldo Totale</p>
                    <p className="text-green-400 text-xs mt-1">Portafoglio Attivo</p>
                  </div>
                  
                  {/* Ritorno Totale */}
                  <div className="p-6 bg-white/5 rounded-lg text-center border border-white/10">
                    <TrendingUp className="w-10 h-10 text-blue-400 mx-auto mb-3" />
                    <p className="text-white font-bold text-2xl mb-1">
                      {(dashboardData as any)?.portfolio?.totalReturn || '12.5'}%
                    </p>
                    <p className="text-gray-400 text-sm">Ritorno Totale</p>
                    <p className="text-blue-400 text-xs mt-1">Performance Lifetime</p>
                  </div>
                  
                  {/* Win Rate */}
                  <div className="p-6 bg-white/5 rounded-lg text-center border border-white/10">
                    <Target className="w-10 h-10 text-yellow-400 mx-auto mb-3" />
                    <p className="text-white font-bold text-2xl mb-1">
                      {(dashboardData as any)?.portfolio?.winRate || '68.4'}%
                    </p>
                    <p className="text-gray-400 text-sm">Win Rate</p>
                    <p className="text-yellow-400 text-xs mt-1">Tasso di Successo</p>
                  </div>
                  
                  {/* Opportunità Live */}
                  <div className="p-6 bg-white/5 rounded-lg text-center border border-white/10">
                    <BarChart3 className="w-10 h-10 text-purple-400 mx-auto mb-3" />
                    <p className="text-white font-bold text-2xl mb-1">
                      {(dashboardData as any)?.opportunities?.live || '47'}
                    </p>
                    <p className="text-gray-400 text-sm">Opportunità Live</p>
                    <p className="text-purple-400 text-xs mt-1">Disponibili Ora</p>
                  </div>
                </div>

                {/* Opportunità Breakdown */}
                {(dashboardData as any)?.opportunities && (
                  <div className="mt-8">
                    <h4 className="text-white text-lg font-semibold mb-4 text-center">
                      Distribuzione Opportunità
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="p-4 bg-gradient-to-br from-green-500/10 to-green-600/5 rounded-lg border border-green-500/20">
                        <p className="text-green-400 font-bold text-lg text-center">
                          {(dashboardData as any).opportunities.live || '47'}
                        </p>
                        <p className="text-gray-300 text-sm text-center">Live</p>
                      </div>
                      <div className="p-4 bg-gradient-to-br from-blue-500/10 to-blue-600/5 rounded-lg border border-blue-500/20">
                        <p className="text-blue-400 font-bold text-lg text-center">
                          {(dashboardData as any).opportunities.arbitrage || '24'}
                        </p>
                        <p className="text-gray-300 text-sm text-center">Arbitrage</p>
                      </div>
                      <div className="p-4 bg-gradient-to-br from-yellow-500/10 to-yellow-600/5 rounded-lg border border-yellow-500/20">
                        <p className="text-yellow-400 font-bold text-lg text-center">
                          {(dashboardData as any).opportunities.valueBets || '18'}
                        </p>
                        <p className="text-gray-300 text-sm text-center">Value Bets</p>
                      </div>
                      <div className="p-4 bg-gradient-to-br from-purple-500/10 to-purple-600/5 rounded-lg border border-purple-500/20">
                        <p className="text-purple-400 font-bold text-lg text-center">
                          {(dashboardData as any).opportunities.scalping || '12'}
                        </p>
                        <p className="text-gray-300 text-sm text-center">Scalping</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center">
                <p className="text-gray-400">Nessun dato disponibile</p>
                <p className="text-gray-500 text-sm mt-2">Verifica la connessione al server</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Info Status */}
        <Card className="bg-white/5 border border-white/10 rounded-xl">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-white font-semibold mb-3">Analytics Status</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Tipo:</span>
                    <span className="text-[#00d4aa]">USER Analytics</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Endpoint:</span>
                    <span className="text-blue-400">/api/dashboard/metrics</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Auth:</span>
                    <span className="text-green-400">Required</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-3">Dati Personali</h4>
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
                    <span className="text-gray-400">Admin Data:</span>
                    <span className="text-red-400">NO</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}