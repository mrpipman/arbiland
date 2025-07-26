
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, BarChart3, Target } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';

interface AnalyticsWidgetProps {
  title: string;
  endpoint: string;
  compact?: boolean;
  showChart?: boolean;
  className?: string;
}

interface MetricData {
  value: number | string;
  change?: number;
  trend?: 'up' | 'down' | 'neutral';
  sparklineData?: Array<{ x: number; y: number }>;
}

export function AnalyticsWidget({ 
  title, 
  endpoint, 
  compact = false, 
  showChart = false,
  className = "" 
}: AnalyticsWidgetProps) {
  const { data, isLoading, error } = useQuery({
    queryKey: [endpoint],
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  if (isLoading) {
    return (
      <Card className={`animate-pulse ${className}`}>
        <CardContent className="p-4">
          <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
          <div className="h-8 bg-gray-200 rounded w-3/4"></div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className={`border-red-200 ${className}`}>
        <CardContent className="p-4">
          <div className="text-red-600 text-sm">
            Failed to load {title.toLowerCase()}
          </div>
        </CardContent>
      </Card>
    );
  }

  const metric = data as MetricData;
  const TrendIcon = metric.trend === 'up' ? TrendingUp : 
                   metric.trend === 'down' ? TrendingDown : 
                   BarChart3;

  return (
    <Card className={className}>
      <CardHeader className={compact ? "pb-2" : "pb-4"}>
        <CardTitle className={`flex items-center justify-between ${compact ? 'text-sm' : 'text-base'}`}>
          {title}
          <TrendIcon className={`w-4 h-4 ${
            metric.trend === 'up' ? 'text-green-600' : 
            metric.trend === 'down' ? 'text-red-600' : 
            'text-gray-600'
          }`} />
        </CardTitle>
      </CardHeader>
      <CardContent className={compact ? "pt-0" : ""}>
        <div className="flex items-center justify-between mb-2">
          <span className={`font-bold ${compact ? 'text-lg' : 'text-2xl'}`}>
            {metric.value}
          </span>
          {metric.change !== undefined && (
            <Badge variant={metric.change > 0 ? 'default' : 'secondary'}>
              {metric.change > 0 ? '+' : ''}{metric.change.toFixed(1)}%
            </Badge>
          )}
        </div>
        
        {showChart && metric.sparklineData && (
          <div className="h-16 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={metric.sparklineData}>
                <Line 
                  type="monotone" 
                  dataKey="y" 
                  stroke="#8884d8" 
                  strokeWidth={2}
                  dot={false}
                />
                <XAxis dataKey="x" hide />
                <YAxis hide />
                <Tooltip />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function AnalyticsGrid({ children, className = "" }: { 
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 ${className}`}>
      {children}
    </div>
  );
}

export function QuickAnalytics() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Quick Analytics</h3>
        <Badge variant="outline" className="text-xs">
          Live
        </Badge>
      </div>
      
      <AnalyticsGrid>
        <AnalyticsWidget
          title="Active Opportunities"
          endpoint="/api/analytics/quick/opportunities"
          compact
          showChart
        />
        <AnalyticsWidget
          title="Average ROI"
          endpoint="/api/analytics/quick/roi"
          compact
        />
        <AnalyticsWidget
          title="Today's Profit"
          endpoint="/api/analytics/quick/profit"
          compact
        />
        <AnalyticsWidget
          title="Success Rate"
          endpoint="/api/analytics/quick/success-rate"
          compact
        />
      </AnalyticsGrid>
    </div>
  );
}
