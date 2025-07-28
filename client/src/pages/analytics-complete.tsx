import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  Target,
  Calendar,
  Activity,
  PieChart,
  LineChart
} from 'lucide-react';

// Inline format functions
const formatCurrency = (amount: number) => `€${amount.toLocaleString()}`;
const formatPercentage = (decimal: number) => `${(decimal * 100).toFixed(1)}%`;

interface PerformanceMetric {
  period: string;
  totalBets: number;
  winRate: number;
  profit: number;
  roi: number;
  avgStake: number;
  sharpeRatio: number;
}

interface SportAnalytics {
  sport: string;
  bets: number;
  profit: number;
  roi: number;
  winRate: number;
  avgOdds: number;
}

export default function Analytics() {
  const [timeframe, setTimeframe] = useState('30d');
  const [analysisType, setAnalysisType] = useState('overview');

  // Fetch analytics data
  const { data: analytics, isLoading } = useQuery({
    queryKey: ['/api/analytics', timeframe],
    refetchInterval: 60000, // 1 minute refresh
  });

  // Enhanced mock analytics data
  const performanceData: PerformanceMetric[] = [
    {
      period: 'Last 7 Days',
      totalBets: 47,
      winRate: 72.3,
      profit: 1247,
      roi: 8.4,
      avgStake: 385,
      sharpeRatio: 1.67
    },
    {
      period: 'Last 30 Days',
      totalBets: 203,
      winRate: 68.9,
      profit: 5641,
      roi: 7.2,
      avgStake: 392,
      sharpeRatio: 1.52
    },
    {
      period: 'Last 90 Days',
      totalBets: 587,
      winRate: 71.2,
      profit: 16294,
      roi: 7.8,
      avgStake: 389,
      sharpeRatio: 1.73
    },
    {
      period: 'All Time',
      totalBets: 1247,
      winRate: 69.7,
      profit: 32847,
      roi: 7.6,
      avgStake: 394,
      sharpeRatio: 1.65
    }
  ];

  const sportAnalytics: SportAnalytics[] = [
    {
      sport: 'Football',
      bets: 324,
      profit: 12847,
      roi: 8.2,
      winRate: 73.1,
      avgOdds: 2.14
    },
    {
      sport: 'Tennis',
      bets: 289,
      profit: 9643,
      roi: 7.9,
      winRate: 69.5,
      avgOdds: 1.87
    },
    {
      sport: 'Basketball',
      bets: 187,
      profit: 6241,
      roi: 7.1,
      winRate: 67.8,
      avgOdds: 1.92
    },
    {
      sport: 'Ice Hockey',
      bets: 156,
      profit: 4116,
      roi: 6.4,
      winRate: 65.4,
      avgOdds: 2.03
    }
  ];

  const getROIColor = (roi: number) => {
    if (roi >= 8) return 'text-green-400';
    if (roi >= 5) return 'text-blue-400';
    if (roi >= 2) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getWinRateColor = (rate: number) => {
    if (rate >= 70) return 'text-green-400';
    if (rate >= 60) return 'text-blue-400';
    if (rate >= 50) return 'text-yellow-400';
    return 'text-red-400';
  };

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
                  <CardTitle className="text-2xl font-bold text-white">Analytics Dashboard</CardTitle>
                  <p className="text-gray-300">Performance tracking • ROI analysis • Statistical insights</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Select value={timeframe} onValueChange={setTimeframe}>
                  <SelectTrigger className="w-32 bg-white/5 border-white/10">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7d">7 Days</SelectItem>
                    <SelectItem value="30d">30 Days</SelectItem>
                    <SelectItem value="90d">90 Days</SelectItem>
                    <SelectItem value="1y">1 Year</SelectItem>
                    <SelectItem value="all">All Time</SelectItem>
                  </SelectContent>
                </Select>
                <Button className="bg-[#00d4aa] hover:bg-[#00c199] text-white">
                  <Calendar className="w-4 h-4 mr-2" />
                  Export Report
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Key Performance Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Total Profit</p>
                  <p className="text-2xl font-bold text-green-400">€32,847</p>
                  <p className="text-green-400 text-sm">+12.4% this month</p>
                </div>
                <DollarSign className="w-8 h-8 text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Win Rate</p>
                  <p className="text-2xl font-bold text-blue-400">69.7%</p>
                  <p className="text-blue-400 text-sm">+2.1% vs last month</p>
                </div>
                <Target className="w-8 h-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Average ROI</p>
                  <p className="text-2xl font-bold text-yellow-400">7.6%</p>
                  <p className="text-yellow-400 text-sm">Above benchmark</p>
                </div>
                <TrendingUp className="w-8 h-8 text-yellow-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Total Bets</p>
                  <p className="text-2xl font-bold text-purple-400">1,247</p>
                  <p className="text-purple-400 text-sm">47 this week</p>
                </div>
                <Activity className="w-8 h-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Analysis Tabs */}
        <Tabs value={analysisType} onValueChange={setAnalysisType}>
          <TabsList className="bg-white/5 border border-white/10">
            <TabsTrigger value="overview" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Overview
            </TabsTrigger>
            <TabsTrigger value="performance" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Performance Trends
            </TabsTrigger>
            <TabsTrigger value="sports" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Sport Analysis
            </TabsTrigger>
            <TabsTrigger value="roi" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              ROI Heatmap
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Performance Trends */}
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <LineChart className="w-5 h-5 mr-2" />
                  Performance Trends
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {performanceData.map((metric, index) => (
                    <div key={index} className="bg-white/5 rounded-lg p-4 border border-white/10">
                      <h4 className="text-white font-medium mb-3">{metric.period}</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-400 text-sm">Bets:</span>
                          <span className="text-white font-medium">{metric.totalBets}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400 text-sm">Win Rate:</span>
                          <span className={`font-medium ${getWinRateColor(metric.winRate)}`}>
                            {metric.winRate}%
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400 text-sm">Profit:</span>
                          <span className="text-green-400 font-medium">{formatCurrency(metric.profit)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400 text-sm">ROI:</span>
                          <span className={`font-medium ${getROIColor(metric.roi)}`}>
                            {metric.roi}%
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400 text-sm">Avg Stake:</span>
                          <span className="text-white font-medium">{formatCurrency(metric.avgStake)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400 text-sm">Sharpe:</span>
                          <span className="text-blue-400 font-medium">{metric.sharpeRatio}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* ROI Heatmap */}
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <PieChart className="w-5 h-5 mr-2" />
                  ROI Heatmap by Sport
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {sportAnalytics.map((sport, index) => (
                    <div key={index} className="bg-white/5 rounded-lg p-4 border border-white/10">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-white font-medium">{sport.sport}</h4>
                        <Badge variant="outline" className={`${getROIColor(sport.roi)} border-current`}>
                          {sport.roi}% ROI
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-400 text-sm">Total Bets:</span>
                          <span className="text-white">{sport.bets}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400 text-sm">Profit:</span>
                          <span className="text-green-400">{formatCurrency(sport.profit)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400 text-sm">Win Rate:</span>
                          <span className={getWinRateColor(sport.winRate)}>{sport.winRate}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400 text-sm">Avg Odds:</span>
                          <span className="text-white">{sport.avgOdds}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Performance Trends Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 mb-4">Detailed performance charts and trend analysis will be displayed here.</p>
                <div className="h-64 bg-white/5 rounded-lg border border-white/10 flex items-center justify-center">
                  <div className="text-gray-400">Performance Charts Loading...</div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sports">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Sport-by-Sport Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 mb-4">Comprehensive breakdown of performance by sport category.</p>
                <div className="h-64 bg-white/5 rounded-lg border border-white/10 flex items-center justify-center">
                  <div className="text-gray-400">Sport Analysis Charts Loading...</div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="roi">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">ROI Heatmap Visualization</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 mb-4">Visual heatmap showing ROI distribution across different segments.</p>
                <div className="h-64 bg-white/5 rounded-lg border border-white/10 flex items-center justify-center">
                  <div className="text-gray-400">ROI Heatmap Loading...</div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Advanced Analytics */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white">Advanced Analytics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400">1.65</div>
                <div className="text-gray-300">Sharpe Ratio</div>
                <div className="text-gray-400 text-sm">Risk-adjusted returns</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">94.2%</div>
                <div className="text-gray-300">Profit Factor</div>
                <div className="text-gray-400 text-sm">Gross profit / Gross loss</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">€394</div>
                <div className="text-gray-300">Avg Stake Size</div>
                <div className="text-gray-400 text-sm">Per bet average</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}