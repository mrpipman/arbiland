import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3, DollarSign, TrendingUp, Target } from 'lucide-react';

export default function AnalyticsMinimal() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['/api/dashboard/metrics'],
    retry: 1
  });

  // Type guard for data
  const portfolioData = data as any;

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

        {/* Status */}
        <Card className="bg-white/5 border border-white/10 rounded-xl">
          <CardContent className="p-6">
            {isLoading ? (
              <p className="text-white text-center">Caricamento dati...</p>
            ) : error ? (
              <div className="text-center">
                <p className="text-red-400">Errore caricamento dati</p>
                <p className="text-gray-400 text-sm mt-2">
                  Endpoint: /api/dashboard/metrics
                </p>
              </div>
            ) : data ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 bg-white/5 rounded-lg text-center">
                  <DollarSign className="w-8 h-8 text-green-400 mx-auto mb-2" />
                  <p className="text-white font-bold text-xl">
                    €{portfolioData?.portfolio?.totalBalance || '0'}
                  </p>
                  <p className="text-gray-400 text-sm">Saldo Totale</p>
                </div>
                
                <div className="p-4 bg-white/5 rounded-lg text-center">
                  <TrendingUp className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                  <p className="text-white font-bold text-xl">
                    {portfolioData?.portfolio?.totalReturn || '0'}%
                  </p>
                  <p className="text-gray-400 text-sm">Ritorno Totale</p>
                </div>
                
                <div className="p-4 bg-white/5 rounded-lg text-center">
                  <Target className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                  <p className="text-white font-bold text-xl">
                    {portfolioData?.portfolio?.winRate || '0'}%
                  </p>
                  <p className="text-gray-400 text-sm">Win Rate</p>
                </div>
                
                <div className="p-4 bg-white/5 rounded-lg text-center">
                  <BarChart3 className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                  <p className="text-white font-bold text-xl">
                    {portfolioData?.opportunities?.live || '0'}
                  </p>
                  <p className="text-gray-400 text-sm">Opportunità Live</p>
                </div>
              </div>
            ) : (
              <p className="text-gray-400 text-center">Nessun dato disponibile</p>
            )}
          </CardContent>
        </Card>

        {/* Debug Info */}
        <Card className="bg-white/5 border border-white/10 rounded-xl">
          <CardContent className="p-6">
            <h3 className="text-white font-semibold mb-4">Informazioni Debug</h3>
            <div className="space-y-2 text-sm">
              <p className="text-gray-300">Status: <span className="text-[#00d4aa]">Analytics USER-focused</span></p>
              <p className="text-gray-300">Endpoint: <span className="text-blue-400">/api/dashboard/metrics</span></p>
              <p className="text-gray-300">Autenticazione: <span className="text-green-400">Required</span></p>
              <p className="text-gray-300">Tipo Dati: <span className="text-yellow-400">Portfolio personale utente</span></p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}