
import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { isUnauthorizedError } from '@/lib/authUtils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';
import { 
  BarChart3, 
  TrendingUp, 
  Calendar,
  Download,
  Filter,
  Target,
  Globe,
  DollarSign,
  PieChart,
  Activity
} from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Pie,
  Cell
} from 'recharts';

// Color palette for charts
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

interface AnalyticsMetrics {
  totalOpportunities: number;
  avgROI: number;
  totalProfit: number;
  winRate: number;
  bestSport: string;
  bestBookmaker: string;
}

interface ROIData {
  sport: string;
  bookmaker: string;
  roi: number;
  opportunities: number;
  profit: number;
  volatility: number;
}

interface TimeSeriesData {
  date: string;
  roi: number;
  profit: number;
  opportunities: number;
}

interface GeographicData {
  country: string;
  avgROI: number;
  userCount: number;
  totalProfit: number;
}

interface SportPerformance {
  sport: string;
  roi: number;
  opportunities: number;
  volume: number;
}

function AnalyticsHeader({ dateRange, onDateRangeChange }: { 
  dateRange: string; 
  onDateRangeChange: (range: string) => void;
}) {
  const { t } = useTranslation();

  return (
    <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
      <CardContent className="p-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Analytics Dashboard</h1>
            <p className="text-gray-300 text-sm">
              Comprehensive analysis of arbitrage opportunities and performance metrics
            </p>
          </div>
          
          <div className="flex space-x-4">
            <Select value={dateRange} onValueChange={onDateRangeChange}>
              <SelectTrigger className="w-48 bg-white/10 border-white/20 text-white">
                <Calendar className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
                <SelectItem value="1y">Last year</SelectItem>
              </SelectContent>
            </Select>
            
            <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function MetricsOverview({ metrics, isLoading }: { 
  metrics: AnalyticsMetrics | undefined; 
  isLoading: boolean;
}) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="oddsjam-card animate-pulse">
            <CardContent className="p-6">
              <div className="h-4 bg-oddsjam-surface rounded w-1/2 mb-2"></div>
              <div className="h-8 bg-oddsjam-surface rounded w-3/4"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const metricCards = [
    {
      title: 'Total Opportunities',
      value: metrics?.totalOpportunities?.toLocaleString() || '0',
      icon: Target,
      color: 'text-blue-600'
    },
    {
      title: 'Average ROI',
      value: `${metrics?.avgROI?.toFixed(2) || '0.00'}%`,
      icon: TrendingUp,
      color: 'text-green-600'
    },
    {
      title: 'Total Profit',
      value: `$${metrics?.totalProfit?.toLocaleString() || '0'}`,
      icon: DollarSign,
      color: 'text-emerald-600'
    },
    {
      title: 'Win Rate',
      value: `${metrics?.winRate?.toFixed(1) || '0.0'}%`,
      icon: Activity,
      color: 'text-purple-600'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {metricCards.map((metric, index) => (
        <Card key={index} className="oddsjam-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-oddsjam-text-secondary mb-1">{metric.title}</p>
                <p className="text-2xl font-bold text-oddsjam-text-primary">{metric.value}</p>
              </div>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-oddsjam ${
                metric.color === 'text-blue-600' ? 'bg-oddsjam-accent/10' :
                metric.color === 'text-green-600' ? 'bg-oddsjam-success/10' :
                metric.color === 'text-emerald-600' ? 'bg-oddsjam-success/10' :
                'bg-oddsjam-warning/10'
              }`}>
                <metric.icon className={`w-6 h-6 ${
                  metric.color === 'text-blue-600' ? 'text-oddsjam-accent' :
                  metric.color === 'text-green-600' ? 'text-oddsjam-success' :
                  metric.color === 'text-emerald-600' ? 'text-oddsjam-success' :
                  'text-oddsjam-warning'
                }`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function ROIHeatmap({ data, isLoading }: { 
  data: ROIData[] | undefined; 
  isLoading: boolean;
}) {
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>ROI Heatmap</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 bg-gray-200 animate-pulse rounded"></div>
        </CardContent>
      </Card>
    );
  }

  // Transform data for heatmap visualization
  const heatmapData = data?.slice(0, 20).map((item, index) => ({
    id: `${item.sport}-${item.bookmaker}`,
    sport: item.sport,
    bookmaker: item.bookmaker,
    roi: item.roi,
    x: index % 5,
    y: Math.floor(index / 5)
  })) || [];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <BarChart3 className="w-5 h-5 mr-2" />
          ROI Heatmap: Sports vs Bookmakers
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Performers List */}
          <div>
            <h4 className="font-semibold text-white mb-4">🏆 Top Performers</h4>
            <div className="space-y-3">
              {data?.slice(0, 10).map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm">
                  <div>
                    <p className="font-medium text-sm text-white">{item.sport}</p>
                    <p className="text-xs text-white/70">{item.bookmaker}</p>
                  </div>
                  <div className="text-right">
                    <Badge variant={item.roi > 5 ? 'default' : 'secondary'} className="bg-oddsjam-accent text-white">
                      {item.roi.toFixed(2)}%
                    </Badge>
                    <p className="text-xs text-white/70 mt-1">
                      {item.opportunities} ops
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Heatmap */}
          <div>
            <h4 className="font-semibold text-white mb-4">📊 Visual Heatmap</h4>
            <div className="grid grid-cols-5 gap-2">
              {heatmapData.map((cell) => (
                <div
                  key={cell.id}
                  className="aspect-square rounded flex items-center justify-center text-xs font-medium text-white"
                  style={{
                    backgroundColor: cell.roi > 5 ? '#00d4aa' : 
                                   cell.roi > 3 ? '#EAB308' : 
                                   cell.roi > 1 ? '#F97316' : '#EF4444'
                  }}
                  title={`${cell.sport} - ${cell.bookmaker}: ${cell.roi.toFixed(2)}%`}
                >
                  {cell.roi.toFixed(1)}%
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between text-xs text-white/70 mt-2">
              <span>Low ROI</span>
              <div className="flex space-x-1">
                <div className="w-4 h-4 bg-red-500 rounded"></div>
                <div className="w-4 h-4 bg-orange-500 rounded"></div>
                <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                <div className="w-4 h-4 bg-oddsjam-accent rounded"></div>
              </div>
              <span>High ROI</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function TimeSeriesChart({ data, isLoading }: { 
  data: TimeSeriesData[] | undefined; 
  isLoading: boolean;
}) {
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Performance Trends</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80 bg-gray-200 animate-pulse rounded"></div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <TrendingUp className="w-5 h-5 mr-2" />
          Performance Trends Over Time
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
            <XAxis dataKey="date" tick={{ fill: '#ffffff' }} />
            <YAxis yAxisId="left" tick={{ fill: '#ffffff' }} />
            <YAxis yAxisId="right" orientation="right" tick={{ fill: '#ffffff' }} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#0B193D', 
                border: '1px solid #ffffff20',
                borderRadius: '8px',
                color: '#ffffff'
              }} 
            />
            <Legend wrapperStyle={{ color: '#ffffff' }} />
            <Line 
              yAxisId="left"
              type="monotone" 
              dataKey="roi" 
              stroke="#00d4aa" 
              strokeWidth={2}
              name="ROI (%)"
            />
            <Line 
              yAxisId="right"
              type="monotone" 
              dataKey="opportunities" 
              stroke="#82ca9d" 
              strokeWidth={2}
              name="Opportunities"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

function SportPerformanceChart({ data, isLoading }: { 
  data: SportPerformance[] | undefined; 
  isLoading: boolean;
}) {
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Sport Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80 bg-gray-200 animate-pulse rounded"></div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <PieChart className="w-5 h-5 mr-2" />
          Performance by Sport
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ResponsiveContainer width="100%" height={250}>
            <RechartsPieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#00d4aa"
                dataKey="opportunities"
                label={({ sport, opportunities }: { sport: string; opportunities: number }) => `${sport}: ${opportunities}`}
              >
                {data?.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#0B193D', 
                  border: '1px solid #ffffff20',
                  borderRadius: '8px',
                  color: '#ffffff'
                }} 
              />
            </RechartsPieChart>
          </ResponsiveContainer>

          <div className="space-y-3">
            <h4 className="font-semibold text-white">Sport Breakdown</h4>
            {data?.map((sport, index) => (
              <div key={sport.sport} className="flex items-center justify-between p-2 bg-white/5 border border-white/10 rounded backdrop-blur-sm">
                <div className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-3"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  ></div>
                  <span className="font-medium text-white">{sport.sport}</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-white">{sport.roi.toFixed(2)}% ROI</p>
                  <p className="text-xs text-white/70">{sport.opportunities} opportunities</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function GeographicAnalysis({ data, isLoading }: { 
  data: GeographicData[] | undefined; 
  isLoading: boolean;
}) {
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Geographic Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 bg-gray-200 animate-pulse rounded"></div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Globe className="w-5 h-5 mr-2" />
          Geographic Performance Analysis
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={data?.slice(0, 10)}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
              <XAxis dataKey="country" tick={{ fill: '#ffffff', fontSize: 12 }} />
              <YAxis tick={{ fill: '#ffffff' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#0B193D', 
                  border: '1px solid #ffffff20',
                  borderRadius: '8px',
                  color: '#ffffff'
                }} 
              />
              <Bar dataKey="avgROI" fill="#00d4aa" name="Average ROI (%)" />
            </BarChart>
          </ResponsiveContainer>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data?.slice(0, 8).map((country, index) => (
              <div key={country.country} className="flex items-center justify-between p-3 bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm">
                <div>
                  <p className="font-medium text-white">{country.country}</p>
                  <p className="text-sm text-white/70">{country.userCount} users</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-oddsjam-accent">{country.avgROI.toFixed(2)}%</p>
                  <p className="text-xs text-white/70">€{country.totalProfit.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function AnalyticsPage() {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { toast } = useToast();
  const [dateRange, setDateRange] = useState('30d');

  // Fetch analytics data
  const { data: metrics, isLoading: metricsLoading } = useQuery<AnalyticsMetrics>({
    queryKey: [`/api/analytics/metrics?range=${dateRange}`],
    enabled: isAuthenticated,
  });

  const { data: roiData, isLoading: roiLoading } = useQuery<ROIData[]>({
    queryKey: [`/api/analytics/roi-heatmap?range=${dateRange}`],
    enabled: isAuthenticated,
  });

  const { data: timeSeriesData, isLoading: timeSeriesLoading } = useQuery<TimeSeriesData[]>({
    queryKey: [`/api/analytics/time-series?range=${dateRange}`],
    enabled: isAuthenticated,
  });

  const { data: sportData, isLoading: sportLoading } = useQuery<SportPerformance[]>({
    queryKey: [`/api/analytics/sports?range=${dateRange}`],
    enabled: isAuthenticated,
  });

  const { data: geoData, isLoading: geoLoading } = useQuery<GeographicData[]>({
    queryKey: [`/api/analytics/geographic?range=${dateRange}`],
    enabled: isAuthenticated,
  });

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Activity className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p>Loading analytics...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center">
          <CardContent>
            <h2 className="text-xl font-semibold mb-4">Authentication Required</h2>
            <p className="text-gray-600 mb-4">Please log in to access analytics</p>
            <Button onClick={() => window.location.href = '/api/login'}>
              Login
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        <PageHeader 
          title="Performance Analytics" 
          subtitle="Detailed insights into your arbitrage trading performance" 
        />
        
        <MetricsOverview metrics={metrics} isLoading={metricsLoading} />
        
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="bg-white/10 border-white/20 grid w-full grid-cols-4">
            <TabsTrigger value="overview" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Overview</TabsTrigger>
            <TabsTrigger value="performance" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Performance</TabsTrigger>
            <TabsTrigger value="sports" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Sports Analysis</TabsTrigger>
            <TabsTrigger value="geographic" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Geographic</TabsTrigger>
          </TabsList>
        
        <TabsContent value="overview" className="space-y-6">
          <TimeSeriesChart data={timeSeriesData} isLoading={timeSeriesLoading} />
          <ROIHeatmap data={roiData} isLoading={roiLoading} />
        </TabsContent>
        
        <TabsContent value="performance" className="space-y-6">
          <TimeSeriesChart data={timeSeriesData} isLoading={timeSeriesLoading} />
          <ROIHeatmap data={roiData} isLoading={roiLoading} />
        </TabsContent>
        
        <TabsContent value="sports" className="space-y-6">
          <SportPerformanceChart data={sportData} isLoading={sportLoading} />
        </TabsContent>
        
        <TabsContent value="geographic" className="space-y-6">
          <GeographicAnalysis data={geoData} isLoading={geoLoading} />
        </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
