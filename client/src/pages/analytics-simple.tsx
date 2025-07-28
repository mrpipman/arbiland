import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  Target,
  RefreshCw,
  AlertCircle,
  Loader2
} from 'lucide-react';

interface DashboardMetrics {
  portfolio?: {
    totalBalance?: string;
    totalReturn?: string;
    winRate?: string;
    sharpeRatio?: string;
  };
  opportunities?: {
    live?: number;
    arbitrage?: number;
    valueBets?: number;
    scalping?: number;
  };
}

export default function AnalyticsSimple() {
  const { 
    data: dashboardMetrics, 
    isLoading, 
    error,
    refetch 
  } = useQuery<DashboardMetrics>({
    queryKey: ['/api/dashboard/metrics'],
    retry: 2,
    refetchOnWindowFocus: false,
    staleTime: 30000
  });

  const formatCurrency = (amount: string | number) => {
    const num = typeof amount === 'string' ? parseFloat(amount) : amount;
    return `€${num.toLocaleString('it-IT', { minimumFractionDigits: 2 })}`;
  };

  const formatPercentage = (value: string | number) => {
    const num = typeof value === 'string' ? parseFloat(value) : value;
    return `${num.toFixed(1)}%`;
  };

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <BarChart3 className="w-8 h-8 text-[#00d4aa]" />
                <div>
                  <CardTitle className="text-2xl font-bold text-white">Le Mie Analytics</CardTitle>
                  <p className="text-gray-300">Tracking delle tue performance personali</p>
                </div>
              </div>
              <Button 
                onClick={() => refetch()}
                variant="outline" 
                size="sm"
                className="bg-white/5 border-white/10 text-white hover:bg-white/10"
                disabled={isLoading}
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
                Aggiorna
              </Button>
            </div>
          </CardHeader>
        </Card>

        {/* Content */}
        {error ? (
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-8 text-center">
              <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
              <h3 className="text-white text-lg font-semibold mb-2">Errore di caricamento</h3>
              <p className="text-gray-300 mb-4">
                {error instanceof Error ? error.message : 'Non riesco a caricare i dati del dashboard'}
              </p>
              <Button onClick={() => refetch()} className="bg-[#00d4aa] text-[#0B193D] hover:bg-[#00d4aa]/90">
                Riprova
              </Button>
            </CardContent>
          </Card>
        ) : isLoading ? (
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-8 text-center">
              <Loader2 className="w-8 h-8 text-[#00d4aa] animate-spin mx-auto mb-4" />
              <p className="text-white">Caricamento dati in corso...</p>
            </CardContent>
          </Card>
        ) : dashboardMetrics ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Saldo Totale</p>
                    <p className="text-2xl font-bold text-green-400">
                      {formatCurrency(dashboardMetrics.portfolio?.totalBalance || '0')}
                    </p>
                    <p className="text-green-400 text-sm">Portfolio attivo</p>
                  </div>
                  <DollarSign className="w-8 h-8 text-green-400" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Ritorno Totale</p>
                    <p className="text-2xl font-bold text-blue-400">
                      {formatPercentage(dashboardMetrics.portfolio?.totalReturn || '0')}
                    </p>
                    <p className="text-blue-400 text-sm">Performance lifetime</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-blue-400" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Win Rate</p>
                    <p className="text-2xl font-bold text-yellow-400">
                      {formatPercentage(dashboardMetrics.portfolio?.winRate || '0')}
                    </p>
                    <p className="text-yellow-400 text-sm">Tasso di successo</p>
                  </div>
                  <Target className="w-8 h-8 text-yellow-400" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Opportunità Live</p>
                    <p className="text-2xl font-bold text-purple-400">
                      {dashboardMetrics.opportunities?.live || '0'}
                    </p>
                    <p className="text-purple-400 text-sm">Disponibili ora</p>
                  </div>
                  <BarChart3 className="w-8 h-8 text-purple-400" />
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-8 text-center">
              <p className="text-gray-300">Nessun dato disponibile</p>
            </CardContent>
          </Card>
        )}

        {/* Additional Info */}
        {dashboardMetrics && (
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white">Opportunità Disponibili</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-white/5 rounded-lg">
                  <p className="text-2xl font-bold text-green-400">
                    {dashboardMetrics.opportunities?.live || '0'}
                  </p>
                  <p className="text-gray-400 text-sm">Live</p>
                </div>
                <div className="text-center p-4 bg-white/5 rounded-lg">
                  <p className="text-2xl font-bold text-blue-400">
                    {dashboardMetrics.opportunities?.arbitrage || '0'}
                  </p>
                  <p className="text-gray-400 text-sm">Arbitrage</p>
                </div>
                <div className="text-center p-4 bg-white/5 rounded-lg">
                  <p className="text-2xl font-bold text-yellow-400">
                    {dashboardMetrics.opportunities?.valueBets || '0'}
                  </p>
                  <p className="text-gray-400 text-sm">Value Bets</p>
                </div>
                <div className="text-center p-4 bg-white/5 rounded-lg">
                  <p className="text-2xl font-bold text-purple-400">
                    {dashboardMetrics.opportunities?.scalping || '0'}
                  </p>
                  <p className="text-gray-400 text-sm">Scalping</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}