import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  Target,
  Activity,
  PieChart,
  RefreshCw,
  AlertCircle,
  CheckCircle,
  Loader2,
  Trophy,
  Users
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart as RechartsPie, Cell } from 'recharts';

// Type definitions for user-specific data
interface UserDashboardMetrics {
  portfolio: {
    totalBalance: string;
    totalReturn: string;
    winRate: string;
    sharpeRatio: string;
  };
  opportunities: {
    live: number;
    arbitrage: number;
    valueBets: number;
    scalping: number;
  };
  recentBets: any[];
  topOpportunities: any[];
}

interface UserStats {
  totalBets: number;
  totalProfit: string;
  winRate: string;
  avgReturn: string;
  sharpeRatio: string;
}

// Utility functions
const formatCurrency = (amount: string | number) => {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  return `€${num.toLocaleString('it-IT', { minimumFractionDigits: 2 })}`;
};

const formatPercentage = (value: string | number) => {
  const num = typeof value === 'string' ? parseFloat(value) : value;
  return `${num.toFixed(1)}%`;
};

const formatNumber = (num: number) => num.toLocaleString('it-IT');

// Colors for charts
const COLORS = ['#00d4aa', '#0066cc', '#ff6b35', '#ffa726'];

export default function AnalyticsUser() {
  const [period, setPeriod] = useState('30d');

  // User dashboard metrics (portfolio, opportunities, etc.)
  const { 
    data: dashboardMetrics, 
    isLoading: dashboardLoading, 
    error: dashboardError,
    refetch: refetchDashboard 
  } = useQuery<UserDashboardMetrics>({
    queryKey: ['/api/dashboard/metrics'],
    retry: 2,
    staleTime: 60000,
    refetchOnWindowFocus: false
  });

  // User personal stats
  const { 
    data: userStats, 
    isLoading: statsLoading,
    error: statsError 
  } = useQuery<UserStats>({
    queryKey: ['/api/user/stats'],
    retry: 2,
    staleTime: 60000
  });

  // Generate mock time series data for user portfolio
  const generateUserTimeSeriesData = () => {
    const data = [];
    const today = new Date();
    
    for (let i = 29; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      
      data.push({
        date: date.toISOString().split('T')[0],
        balance: 10000 + Math.random() * 2000,
        profit: Math.random() * 200 - 50,
        winRate: 60 + Math.random() * 20
      });
    }
    return data;
  };

  const timeSeriesData = generateUserTimeSeriesData();

  // Prepare opportunities distribution data
  const opportunitiesData = dashboardMetrics ? [
    { name: 'Live', value: dashboardMetrics.opportunities.live, color: COLORS[0] },
    { name: 'Arbitrage', value: dashboardMetrics.opportunities.arbitrage, color: COLORS[1] },
    { name: 'Value Bets', value: dashboardMetrics.opportunities.valueBets, color: COLORS[2] },
    { name: 'Scalping', value: dashboardMetrics.opportunities.scalping, color: COLORS[3] }
  ] : [];

  // Error component
  const ErrorState = ({ message, onRetry }: { message: string; onRetry?: () => void }) => (
    <div className="flex items-center justify-center p-8 text-center">
      <div className="space-y-4">
        <AlertCircle className="w-12 h-12 text-red-400 mx-auto" />
        <p className="text-gray-300">{message}</p>
        {onRetry && (
          <Button onClick={onRetry} variant="outline" className="bg-white/5 border-white/10 text-white hover:bg-white/10">
            <RefreshCw className="w-4 h-4 mr-2" />
            Riprova
          </Button>
        )}
      </div>
    </div>
  );

  // Loading component
  const LoadingState = () => (
    <div className="flex items-center justify-center p-8">
      <Loader2 className="w-8 h-8 text-[#00d4aa] animate-spin" />
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Card */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <BarChart3 className="w-8 h-8 text-[#00d4aa]" />
                <div>
                  <CardTitle className="text-2xl font-bold text-white">Le Mie Analytics</CardTitle>
                  <p className="text-gray-300">Tracking delle tue performance • ROI personale • Portfolio insights</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button 
                  onClick={() => refetchDashboard()}
                  variant="outline" 
                  size="sm"
                  className="bg-white/5 border-white/10 text-white hover:bg-white/10"
                  disabled={dashboardLoading}
                >
                  <RefreshCw className={`w-4 h-4 mr-2 ${dashboardLoading ? 'animate-spin' : ''}`} />
                  Aggiorna
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Period Filter */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <Activity className="w-5 h-5 text-[#00d4aa]" />
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Periodo di analisi</label>
                <Select value={period} onValueChange={setPeriod}>
                  <SelectTrigger className="bg-white/5 border-white/10 text-white w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#1a2847] border-white/10">
                    <SelectItem value="7d">Ultimi 7 giorni</SelectItem>
                    <SelectItem value="30d">Ultimi 30 giorni</SelectItem>
                    <SelectItem value="90d">Ultimi 90 giorni</SelectItem>
                    <SelectItem value="1y">Ultimo anno</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Portfolio Overview */}
        {dashboardError ? (
          <ErrorState message="Errore nel caricamento del portfolio" onRetry={refetchDashboard} />
        ) : dashboardLoading ? (
          <LoadingState />
        ) : dashboardMetrics ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Saldo Totale</p>
                    <p className="text-2xl font-bold text-green-400">{formatCurrency(dashboardMetrics.portfolio.totalBalance)}</p>
                    <p className="text-green-400 text-sm">
                      <CheckCircle className="w-3 h-3 inline mr-1" />
                      Portfolio attivo
                    </p>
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
                    <p className="text-2xl font-bold text-blue-400">{formatPercentage(dashboardMetrics.portfolio.totalReturn)}</p>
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
                    <p className="text-2xl font-bold text-yellow-400">{formatPercentage(dashboardMetrics.portfolio.winRate)}</p>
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
                    <p className="text-gray-400 text-sm">Sharpe Ratio</p>
                    <p className="text-2xl font-bold text-purple-400">{dashboardMetrics.portfolio.sharpeRatio}</p>
                    <p className="text-purple-400 text-sm">Risk-adjusted return</p>
                  </div>
                  <Trophy className="w-8 h-8 text-purple-400" />
                </div>
              </CardContent>
            </Card>
          </div>
        ) : null}

        {/* Analytics Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="bg-white/5 border border-white/10 backdrop-blur-sm">
            <TabsTrigger value="overview" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-[#0B193D]">
              Overview
            </TabsTrigger>
            <TabsTrigger value="performance" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-[#0B193D]">
              Performance
            </TabsTrigger>
            <TabsTrigger value="opportunities" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-[#0B193D]">
              Opportunità
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Portfolio Trend */}
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2 text-[#00d4aa]" />
                    Andamento Portfolio
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={timeSeriesData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="date" stroke="#9CA3AF" />
                      <YAxis stroke="#9CA3AF" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#1a2847',
                          border: '1px solid rgba(255,255,255,0.1)',
                          borderRadius: '8px',
                          color: '#fff'
                        }}
                      />
                      <Line type="monotone" dataKey="balance" stroke="#00d4aa" strokeWidth={2} name="Saldo" />
                      <Line type="monotone" dataKey="profit" stroke="#0066cc" strokeWidth={2} name="Profitto Giornaliero" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Opportunities Distribution */}
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <PieChart className="w-5 h-5 mr-2 text-[#00d4aa]" />
                    Distribuzione Opportunità
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {dashboardMetrics && (
                    <div className="space-y-4">
                      {opportunitiesData.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: item.color }}></div>
                            <span className="text-white font-medium">{item.name}</span>
                          </div>
                          <Badge variant="secondary" className="bg-white/10 text-white">
                            {formatNumber(item.value)}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <BarChart3 className="w-5 h-5 mr-2 text-[#00d4aa]" />
                  Performance Giornaliere
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={timeSeriesData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="date" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1a2847',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '8px',
                        color: '#fff'
                      }}
                    />
                    <Bar dataKey="profit" fill="#00d4aa" name="Profitto Giornaliero" />
                    <Bar dataKey="winRate" fill="#0066cc" name="Win Rate %" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="opportunities" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {dashboardMetrics && (
                <>
                  <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Activity className="w-6 h-6 text-green-400" />
                      </div>
                      <h3 className="text-white font-semibold mb-2">Live</h3>
                      <p className="text-2xl font-bold text-green-400">{formatNumber(dashboardMetrics.opportunities.live)}</p>
                      <p className="text-gray-400 text-sm mt-2">Opportunità attive</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Target className="w-6 h-6 text-blue-400" />
                      </div>
                      <h3 className="text-white font-semibold mb-2">Arbitrage</h3>
                      <p className="text-2xl font-bold text-blue-400">{formatNumber(dashboardMetrics.opportunities.arbitrage)}</p>
                      <p className="text-gray-400 text-sm mt-2">Arbitraggi disponibili</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <TrendingUp className="w-6 h-6 text-yellow-400" />
                      </div>
                      <h3 className="text-white font-semibold mb-2">Value Bets</h3>
                      <p className="text-2xl font-bold text-yellow-400">{formatNumber(dashboardMetrics.opportunities.valueBets)}</p>
                      <p className="text-gray-400 text-sm mt-2">Scommesse di valore</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Users className="w-6 h-6 text-purple-400" />
                      </div>
                      <h3 className="text-white font-semibold mb-2">Scalping</h3>
                      <p className="text-2xl font-bold text-purple-400">{formatNumber(dashboardMetrics.opportunities.scalping)}</p>
                      <p className="text-gray-400 text-sm mt-2">Opportunità scalping</p>
                    </CardContent>
                  </Card>
                </>
              )}
            </div>

            {/* Recent Bets */}
            {dashboardMetrics?.recentBets && dashboardMetrics.recentBets.length > 0 && (
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Activity className="w-5 h-5 mr-2 text-[#00d4aa]" />
                    Scommesse Recenti
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {dashboardMetrics.recentBets.slice(0, 5).map((bet: any, index: number) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                        <div>
                          <p className="text-white font-medium">{bet.event || 'Evento'}</p>
                          <p className="text-gray-400 text-sm">{bet.bookmaker || 'Bookmaker'} • {bet.sport || 'Sport'}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-green-400 font-bold">{bet.profit ? formatCurrency(bet.profit) : '€0.00'}</p>
                          <p className="text-gray-400 text-sm">{bet.roi ? formatPercentage(bet.roi) : '0%'} ROI</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}