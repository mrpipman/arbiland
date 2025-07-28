import { useState, useMemo } from 'react';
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
  Calendar,
  Activity,
  PieChart,
  LineChart,
  Download,
  Filter,
  RefreshCw,
  AlertCircle,
  CheckCircle,
  Loader2
} from 'lucide-react';
import { LineChart as RechartsLine, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart as RechartsPie, Cell } from 'recharts';

// Type definitions based on API responses
interface AnalyticsMetrics {
  totalOpportunities: number;
  avgROI: number;
  totalProfit: number;
  winRate: number;
  bestSport: string;
  bestBookmaker: string;
}

interface ROIHeatmapData {
  sport: string;
  bookmaker: string;
  roi: number;
  opportunities: number;
  profit: number;
  volatility: number;
}

interface TimeSeriesData {
  date: string;
  profit: number;
  roi: number;
  opportunities: number;
}

// Utility functions for data formatting
const formatCurrency = (amount: number) => `€${amount.toLocaleString('it-IT', { minimumFractionDigits: 2 })}`;
const formatPercentage = (decimal: number) => `${decimal.toFixed(1)}%`;
const formatNumber = (num: number) => num.toLocaleString('it-IT');

// Color scheme matching OddsJam design
const COLORS = ['#00d4aa', '#0066cc', '#ff6b35', '#ffa726', '#ab47bc', '#26a69a'];

interface AnalyticsFilters {
  range: string;
  sport: string;
  bookmaker: string;
}

export default function AnalyticsEnterprise() {
  const [filters, setFilters] = useState<AnalyticsFilters>({
    range: '30d',
    sport: 'all',
    bookmaker: 'all'
  });

  // Core analytics metrics with error handling
  const { 
    data: metrics, 
    isLoading: metricsLoading, 
    error: metricsError,
    refetch: refetchMetrics 
  } = useQuery<AnalyticsMetrics>({
    queryKey: ['/api/analytics/metrics', filters.range],
    retry: 2,
    staleTime: 60000,
    refetchOnWindowFocus: false
  });

  // ROI Heatmap data
  const { 
    data: heatmapData, 
    isLoading: heatmapLoading,
    error: heatmapError 
  } = useQuery<ROIHeatmapData[]>({
    queryKey: ['/api/analytics/roi-heatmap', filters.range, filters.sport, filters.bookmaker],
    retry: 2,
    staleTime: 60000
  });

  // Time series data for performance trends
  const { 
    data: timeSeriesData, 
    isLoading: timeSeriesLoading,
    error: timeSeriesError 
  } = useQuery<TimeSeriesData[]>({
    queryKey: ['/api/analytics/time-series', filters.range],
    retry: 2,
    staleTime: 60000
  });

  // Bookmaker performance data
  const { 
    data: bookmakerData, 
    isLoading: bookmakerLoading 
  } = useQuery({
    queryKey: ['/api/analytics/bookmaker-performance', filters.range],
    retry: 2,
    staleTime: 60000
  });

  // Process heatmap data for visualization
  const processedHeatmapData = useMemo(() => {
    if (!heatmapData) return [];
    return heatmapData.map((item, index) => ({
      ...item,
      color: COLORS[index % COLORS.length]
    }));
  }, [heatmapData]);

  // Handle data export
  const handleExport = async (format: 'json' | 'csv' = 'json') => {
    try {
      const response = await fetch('/api/analytics/export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ range: filters.range, format })
      });

      if (!response.ok) throw new Error('Export failed');

      if (format === 'csv') {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `analytics-${filters.range}-${Date.now()}.csv`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      } else {
        const data = await response.json();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `analytics-${filters.range}-${Date.now()}.json`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      }
    } catch (error) {
      console.error('Export error:', error);
    }
  };

  // Error state component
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

  // Loading state component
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
                  <CardTitle className="text-2xl font-bold text-white">Analytics Enterprise</CardTitle>
                  <p className="text-gray-300">Performance tracking • ROI analysis • Statistical insights</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button 
                  onClick={() => refetchMetrics()}
                  variant="outline" 
                  size="sm"
                  className="bg-white/5 border-white/10 text-white hover:bg-white/10"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Aggiorna
                </Button>
                <Button 
                  onClick={() => handleExport('csv')}
                  variant="outline" 
                  size="sm"
                  className="bg-white/5 border-white/10 text-white hover:bg-white/10"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Esporta CSV
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Filters */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <Filter className="w-5 h-5 text-[#00d4aa]" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1">
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Periodo</label>
                  <Select value={filters.range} onValueChange={(value) => setFilters(prev => ({ ...prev, range: value }))}>
                    <SelectTrigger className="bg-white/5 border-white/10 text-white">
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
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Sport</label>
                  <Select value={filters.sport} onValueChange={(value) => setFilters(prev => ({ ...prev, sport: value }))}>
                    <SelectTrigger className="bg-white/5 border-white/10 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1a2847] border-white/10">
                      <SelectItem value="all">Tutti gli sport</SelectItem>
                      <SelectItem value="football">Football</SelectItem>
                      <SelectItem value="tennis">Tennis</SelectItem>
                      <SelectItem value="basketball">Basketball</SelectItem>
                      <SelectItem value="hockey">Ice Hockey</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Bookmaker</label>
                  <Select value={filters.bookmaker} onValueChange={(value) => setFilters(prev => ({ ...prev, bookmaker: value }))}>
                    <SelectTrigger className="bg-white/5 border-white/10 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1a2847] border-white/10">
                      <SelectItem value="all">Tutti i bookmaker</SelectItem>
                      <SelectItem value="bet365">Bet365</SelectItem>
                      <SelectItem value="pinnacle">Pinnacle</SelectItem>
                      <SelectItem value="betfair">Betfair</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Metrics Overview */}
        {metricsError ? (
          <ErrorState message="Errore nel caricamento delle metriche" onRetry={refetchMetrics} />
        ) : metricsLoading ? (
          <LoadingState />
        ) : metrics ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Profitto Totale</p>
                    <p className="text-2xl font-bold text-green-400">{formatCurrency(metrics.totalProfit)}</p>
                    <p className="text-green-400 text-sm">
                      <CheckCircle className="w-3 h-3 inline mr-1" />
                      Performance positiva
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
                    <p className="text-gray-400 text-sm">ROI Medio</p>
                    <p className="text-2xl font-bold text-blue-400">{formatPercentage(metrics.avgROI)}</p>
                    <p className="text-blue-400 text-sm">Sopra il benchmark</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-blue-400" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Opportunità</p>
                    <p className="text-2xl font-bold text-yellow-400">{formatNumber(metrics.totalOpportunities)}</p>
                    <p className="text-yellow-400 text-sm">Totali identificate</p>
                  </div>
                  <Target className="w-8 h-8 text-yellow-400" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Win Rate</p>
                    <p className="text-2xl font-bold text-purple-400">{formatPercentage(metrics.winRate)}</p>
                    <p className="text-purple-400 text-sm">Performance vincente</p>
                  </div>
                  <Activity className="w-8 h-8 text-purple-400" />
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
              Performance Trends
            </TabsTrigger>
            <TabsTrigger value="heatmap" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-[#0B193D]">
              ROI Heatmap
            </TabsTrigger>
            <TabsTrigger value="bookmakers" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-[#0B193D]">
              Bookmaker Analysis
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Performance Trends Chart */}
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <LineChart className="w-5 h-5 mr-2 text-[#00d4aa]" />
                    Andamento Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {timeSeriesError ? (
                    <ErrorState message="Errore nel caricamento dei dati temporali" />
                  ) : timeSeriesLoading ? (
                    <LoadingState />
                  ) : timeSeriesData && timeSeriesData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={300}>
                      <RechartsLine data={timeSeriesData}>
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
                        <Line type="monotone" dataKey="profit" stroke="#00d4aa" strokeWidth={2} />
                        <Line type="monotone" dataKey="roi" stroke="#0066cc" strokeWidth={2} />
                      </RechartsLine>
                    </ResponsiveContainer>
                  ) : (
                    <div className="text-center text-gray-400 py-8">Nessun dato disponibile</div>
                  )}
                </CardContent>
              </Card>

              {/* Sport Distribution */}
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <PieChart className="w-5 h-5 mr-2 text-[#00d4aa]" />
                    Distribuzione Sport
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {processedHeatmapData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={300}>
                      <RechartsPie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#1a2847',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '8px',
                            color: '#fff'
                          }}
                        />
                      </RechartsPie>
                    </ResponsiveContainer>
                  ) : (
                    <div className="text-center text-gray-400 py-8">Dati in caricamento...</div>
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
                  Performance Trends
                </CardTitle>
              </CardHeader>
              <CardContent>
                {timeSeriesError ? (
                  <ErrorState message="Errore nel caricamento dei trend" />
                ) : timeSeriesLoading ? (
                  <LoadingState />
                ) : timeSeriesData && timeSeriesData.length > 0 ? (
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
                      <Bar dataKey="profit" fill="#00d4aa" />
                      <Bar dataKey="opportunities" fill="#0066cc" />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="text-center text-gray-400 py-8">Nessun dato di performance disponibile</div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="heatmap" className="space-y-6">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Target className="w-5 h-5 mr-2 text-[#00d4aa]" />
                  ROI Heatmap
                </CardTitle>
              </CardHeader>
              <CardContent>
                {heatmapError ? (
                  <ErrorState message="Errore nel caricamento della heatmap" />
                ) : heatmapLoading ? (
                  <LoadingState />
                ) : heatmapData && heatmapData.length > 0 ? (
                  <div className="space-y-4">
                    {heatmapData.map((item, index) => (
                      <div key={index} className="bg-white/5 rounded-lg p-4 border border-white/10">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-white font-semibold">{item.sport} - {item.bookmaker}</h4>
                            <div className="flex items-center space-x-4 mt-2">
                              <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                                ROI: {formatPercentage(item.roi)}
                              </Badge>
                              <Badge variant="secondary" className="bg-blue-500/20 text-blue-400">
                                Opportunità: {item.opportunities}
                              </Badge>
                              <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-400">
                                Profitto: {formatCurrency(item.profit)}
                              </Badge>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-400">Volatilità</p>
                            <p className="text-lg font-bold text-white">{formatPercentage(item.volatility)}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center text-gray-400 py-8">Nessun dato heatmap disponibile</div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="bookmakers" className="space-y-6">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Activity className="w-5 h-5 mr-2 text-[#00d4aa]" />
                  Analisi Bookmaker
                </CardTitle>
              </CardHeader>
              <CardContent>
                {bookmakerLoading ? (
                  <LoadingState />
                ) : bookmakerData && Array.isArray(bookmakerData) && bookmakerData.length > 0 ? (
                  <div className="space-y-4">
                    {bookmakerData.map((bookmaker: any, index: number) => (
                      <div key={index} className="bg-white/5 rounded-lg p-4 border border-white/10">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-white font-semibold">{bookmaker.bookmaker}</h4>
                            <div className="flex items-center space-x-4 mt-2">
                              <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                                ROI Medio: {formatPercentage(bookmaker.avgROI)}
                              </Badge>
                              <Badge variant="secondary" className="bg-blue-500/20 text-blue-400">
                                Opportunità: {bookmaker.opportunities}
                              </Badge>
                              <Badge variant="secondary" className="bg-purple-500/20 text-purple-400">
                                Sport: {bookmaker.sportsCovered}
                              </Badge>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-400">Profitto Medio</p>
                            <p className="text-lg font-bold text-white">{formatCurrency(bookmaker.avgProfit)}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center text-gray-400 py-8">Nessun dato bookmaker disponibile</div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}