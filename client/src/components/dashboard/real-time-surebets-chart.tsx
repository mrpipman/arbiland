import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  type ChartOptions,
  type ChartData,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Activity, Clock } from "lucide-react";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface StatsDataPoint {
  timestamp: string;
  liveSureBets?: number;
  prematchSureBets?: number;
  timeLabel: string;
  isCurrent?: boolean;
}

interface StatsResponse {
  success: boolean;
  data: StatsDataPoint[];
  summary: {
    currentLive?: number;
    currentPrematch?: number;
    avgLastHour: number;
    peakLastHour: number;
    trend: 'up' | 'down';
  };
  metadata: {
    lastUpdated: string;
    intervalMinutes: number;
    dataPoints: number;
  };
}

export default function RealTimeSureBetsChart() {
  const [combinedData, setCombinedData] = useState<{
    live: StatsDataPoint[];
    prematch: StatsDataPoint[];
  }>({ live: [], prematch: [] });

  // Fetch live data every 5 seconds
  const { data: liveData } = useQuery<StatsResponse>({
    queryKey: ['/api/stats/live'],
    queryFn: async () => {
      const response = await fetch('/api/stats/live');
      if (!response.ok) throw new Error('Failed to fetch live stats');
      return response.json();
    },
    refetchInterval: 5000, // 5 seconds
    refetchIntervalInBackground: true,
  });

  // Fetch prematch data every 30 seconds
  const { data: prematchData } = useQuery<StatsResponse>({
    queryKey: ['/api/stats/prematch'],
    queryFn: async () => {
      const response = await fetch('/api/stats/prematch');
      if (!response.ok) throw new Error('Failed to fetch prematch stats');
      return response.json();
    },
    refetchInterval: 30000, // 30 seconds
    refetchIntervalInBackground: true,
  });

  // Update combined data when either live or prematch data changes
  useEffect(() => {
    if (liveData?.data || prematchData?.data) {
      setCombinedData({
        live: liveData?.data || [],
        prematch: prematchData?.data || []
      });
    }
  }, [liveData, prematchData]);

  // Prepare chart data
  const chartData: ChartData<'line'> = {
    labels: combinedData.live.map(point => point.timeLabel),
    datasets: [
      {
        label: 'Live SureBets',
        data: combinedData.live.map(point => point.liveSureBets || 0),
        borderColor: 'rgb(239, 68, 68)', // red-500
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        borderWidth: 2,
        tension: 0.4,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: 'rgb(239, 68, 68)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
      },
      {
        label: 'Pre-match SureBets',
        data: combinedData.prematch.map(point => point.prematchSureBets || 0),
        borderColor: 'rgb(34, 197, 94)', // green-500
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        borderWidth: 2,
        tension: 0.4,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: 'rgb(34, 197, 94)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
      },
    ],
  };

  const chartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          padding: 20,
          usePointStyle: true,
          font: {
            size: 12,
            weight: 500,
          },
        },
      },
      title: {
        display: false,
      },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        cornerRadius: 8,
        padding: 12,
        displayColors: true,
        callbacks: {
          title: (context) => {
            return `Time: ${context[0].label}`;
          },
          label: (context) => {
            const label = context.dataset.label || '';
            return `${label}: ${context.parsed.y} opportunities`;
          },
        },
      },
    },
    scales: {
      x: {
        display: true,
        title: {
          display: true,
          text: 'Time (Last Hour)',
          color: '#6b7280',
          font: {
            size: 12,
          },
        },
        grid: {
          color: 'rgba(156, 163, 175, 0.2)',
        },
        ticks: {
          color: '#6b7280',
          font: {
            size: 11,
          },
          maxTicksLimit: 8,
        },
      },
      y: {
        display: true,
        title: {
          display: true,
          text: 'Number of SureBets',
          color: '#6b7280',
          font: {
            size: 12,
          },
        },
        grid: {
          color: 'rgba(156, 163, 175, 0.2)',
        },
        ticks: {
          color: '#6b7280',
          font: {
            size: 11,
          },
          stepSize: 5,
        },
        min: 0,
      },
    },
    interaction: {
      mode: 'nearest',
      axis: 'x',
      intersect: false,
    },
    elements: {
      point: {
        hoverRadius: 8,
      },
    },
  };

  const liveCount = liveData?.summary?.currentLive || 0;
  const prematchCount = prematchData?.summary?.currentPrematch || 0;
  const liveTrend = liveData?.summary?.trend || 'down';
  const prematchTrend = prematchData?.summary?.trend || 'down';

  return (
    <Card className="w-full">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Activity className="h-5 w-5 text-blue-600" />
              SureBets Tracking - Last Hour
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-400">
              Real-time monitoring of live and pre-match arbitrage opportunities
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Badge variant="outline" className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              Live: 5s
            </Badge>
            <Badge variant="outline" className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              Pre-match: 30s
            </Badge>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        {/* Current Stats Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-red-700 dark:text-red-400">Live</p>
                <p className="text-2xl font-bold text-red-600 dark:text-red-500">{liveCount}</p>
              </div>
              {liveTrend === 'up' ? (
                <TrendingUp className="h-4 w-4 text-red-600" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-600" />
              )}
            </div>
          </div>
          
          <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-700 dark:text-green-400">Pre-match</p>
                <p className="text-2xl font-bold text-green-600 dark:text-green-500">{prematchCount}</p>
              </div>
              {prematchTrend === 'up' ? (
                <TrendingUp className="h-4 w-4 text-green-600" />
              ) : (
                <TrendingDown className="h-4 w-4 text-green-600" />
              )}
            </div>
          </div>
          
          <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
            <div>
              <p className="text-sm font-medium text-blue-700 dark:text-blue-400">Live Peak</p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-500">
                {liveData?.summary?.peakLastHour || 0}
              </p>
            </div>
          </div>
          
          <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-lg">
            <div>
              <p className="text-sm font-medium text-purple-700 dark:text-purple-400">Pre-match Peak</p>
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-500">
                {prematchData?.summary?.peakLastHour || 0}
              </p>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="h-80 w-full">
          {combinedData.live.length > 0 || combinedData.prematch.length > 0 ? (
            <Line data={chartData} options={chartOptions} />
          ) : (
            <div className="h-full flex items-center justify-center text-gray-500 dark:text-gray-400">
              <div className="text-center">
                <Activity className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p>Loading real-time data...</p>
              </div>
            </div>
          )}
        </div>

        {/* Last Update Info */}
        <div className="flex justify-between items-center mt-4 text-xs text-gray-500 dark:text-gray-400">
          <span>
            Live updated: {liveData?.metadata?.lastUpdated 
              ? new Date(liveData.metadata.lastUpdated).toLocaleTimeString() 
              : 'Never'}
          </span>
          <span>
            Pre-match updated: {prematchData?.metadata?.lastUpdated 
              ? new Date(prematchData.metadata.lastUpdated).toLocaleTimeString() 
              : 'Never'}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}