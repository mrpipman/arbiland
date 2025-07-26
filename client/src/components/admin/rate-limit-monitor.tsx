import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

interface RateLimitStatus {
  key: string;
  current: number;
  limit: number | string;
  remaining: number | string;
  resetTime: number | string;
  windowStart: number | string;
  windowType?: string;
  windowData?: Array<{
    windowSize: number;
    windowSizeMinutes: number;
    current: number;
    oldestEntryTimestamp: number;
    oldestEntryAge: number;
    resetInSeconds: number;
  }>;
  redis?: {
    connected: boolean;
    error?: string;
  };
}

interface RateLimitStats {
  totalActiveKeys: number;
  totalRequests: number;
  averageRequestsPerKey: number;
  redisConnected: boolean;
  sampleKeys: string[];
  clusterInfo?: {
    nodeCount: number;
    nodes: {
      host: string;
      port: number;
      status: string;
    }[];
  };
  cpuMonitoring?: {
    currentUsage: number;
    loadFactor: number;
    status: string;
    lastUpdate: string;
    thresholds: {
      high: number;
      low: number;
      reductionFactor: number;
    };
    error?: string;
  };
  error?: string;
}

export default function RateLimitMonitor() {
  const [isVisible, setIsVisible] = useState(false);

  const { data: rateLimitData, refetch } = useQuery({
    queryKey: ['/api/rate-limit-status'],
    queryFn: async () => {
      const response = await fetch('/api/rate-limit-status');
      if (!response.ok) throw new Error('Failed to fetch rate limit status');
      return response.json();
    },
    enabled: isVisible,
    refetchInterval: isVisible ? 5000 : false, // Refresh every 5 seconds when visible
  });

  const status: RateLimitStatus = rateLimitData?.status;
  const stats: RateLimitStats = rateLimitData?.stats;

  const formatTime = (timestamp: number | string) => {
    if (typeof timestamp !== 'number') return 'N/A';
    return new Date(timestamp).toLocaleTimeString();
  };

  const getUsagePercentage = () => {
    if (!status || typeof status.limit !== 'number' || typeof status.current !== 'number') return 0;
    return (status.current / status.limit) * 100;
  };

  const getStatusColor = () => {
    const usage = getUsagePercentage();
    if (usage >= 90) return 'destructive';
    if (usage >= 70) return 'warning';
    return 'default';
  };

  if (!isVisible) {
    return (
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsVisible(true)}
        className="fixed bottom-4 right-4 z-50"
      >
        Rate Limits
      </Button>
    );
  }

  return (
    <Card className="fixed bottom-4 right-4 z-50 w-96 shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Rate Limit Monitor</CardTitle>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => refetch()}
          >
            Refresh
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsVisible(false)}
          >
            ×
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {status ? (
          <>
            {/* Key Info */}
            <div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Client ID</div>
              <div className="text-sm font-mono">{status.key}</div>
            </div>

            {/* Usage Progress */}
            <div>
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
                <span>Usage</span>
                <span>
                  {status.current}/{status.limit}
                </span>
              </div>
              <Progress 
                value={getUsagePercentage()} 
                className="h-2"
              />
            </div>

            {/* Status Badge */}
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500 dark:text-gray-400">Status</span>
              <Badge variant={getStatusColor()}>
                {getUsagePercentage() >= 100 ? 'Rate Limited' : 
                 getUsagePercentage() >= 90 ? 'Near Limit' :
                 getUsagePercentage() >= 70 ? 'High Usage' : 'Normal'}
              </Badge>
            </div>

            {/* Remaining Requests */}
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500 dark:text-gray-400">Remaining</span>
              <span className="text-sm font-medium">{status.remaining}</span>
            </div>

            {/* Reset Time */}
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500 dark:text-gray-400">Reset Time</span>
              <span className="text-sm">{formatTime(status.resetTime)}</span>
            </div>

            {/* Window Type */}
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500 dark:text-gray-400">Window Type</span>
              <Badge variant="outline">
                {status?.windowType || 'sliding'}
              </Badge>
            </div>

            {/* Window Start (Oldest Entry) */}
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500 dark:text-gray-400">Oldest Entry</span>
              <span className="text-sm">{formatTime(status.windowStart)}</span>
            </div>

            {/* Redis Connection Status */}
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {stats?.clusterInfo ? 'Cluster Status' : 'Redis Status'}
              </span>
              <Badge variant={status?.redis?.connected ? 'default' : 'destructive'}>
                {status?.redis?.connected ? 
                  (stats?.clusterInfo ? `Cluster (${stats.clusterInfo.nodeCount} nodes)` : 'Connected') 
                  : 'Disconnected'}
              </Badge>
            </div>

            {/* Cluster Information */}
            {stats?.clusterInfo && (
              <div className="border-t pt-2">
                <div className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Redis Cluster Nodes
                </div>
                
                <div className="space-y-1">
                  {stats.clusterInfo.nodes.slice(0, 3).map((node, index) => (
                    <div key={index} className="flex items-center justify-between text-xs">
                      <span className="text-gray-500 dark:text-gray-400">
                        {node.host}:{node.port}
                      </span>
                      <Badge variant={node.status === 'ready' ? 'default' : 'secondary'}>
                        {node.status}
                      </Badge>
                    </div>
                  ))}
                  {stats.clusterInfo.nodes.length > 3 && (
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      +{stats.clusterInfo.nodes.length - 3} more nodes
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Redis Stats */}
            {stats && (
              <>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500 dark:text-gray-400">Active Keys</span>
                  <span className="text-sm font-medium">{stats.totalActiveKeys}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500 dark:text-gray-400">Total Requests</span>
                  <span className="text-sm font-medium">{stats.totalRequests}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500 dark:text-gray-400">Avg/Key</span>
                  <span className="text-sm font-medium">{stats.averageRequestsPerKey}</span>
                </div>
              </>
            )}

            {/* CPU Monitoring */}
            {stats?.cpuMonitoring && (
              <div className="border-t pt-2">
                <div className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Dynamic Rate Limiting
                </div>
                
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-gray-500 dark:text-gray-400">CPU Usage</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium">{stats.cpuMonitoring.currentUsage.toFixed(1)}%</span>
                    <Badge variant={
                      stats.cpuMonitoring.status === 'high-load' ? 'destructive' :
                      stats.cpuMonitoring.status === 'low-load' ? 'default' : 'secondary'
                    }>
                      {stats.cpuMonitoring.status}
                    </Badge>
                  </div>
                </div>
                
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      stats.cpuMonitoring.status === 'high-load' ? 'bg-red-500' :
                      stats.cpuMonitoring.status === 'low-load' ? 'bg-green-500' : 'bg-blue-500'
                    }`}
                    style={{ width: `${Math.min(stats.cpuMonitoring.currentUsage, 100)}%` }}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500 dark:text-gray-400">Load Factor</span>
                  <span className="text-sm font-medium">
                    {(stats.cpuMonitoring.loadFactor * 100).toFixed(0)}%
                  </span>
                </div>
                
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Limits adjusted dynamically based on CPU load
                </div>
              </div>
            )}

            {/* Sliding Window Details */}
            {status?.windowData && status.windowData.length > 0 && (
              <div className="border-t pt-2">
                <div className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Sliding Window Details
                </div>
                {status.windowData.map((window, index) => (
                  <div key={index} className="text-xs space-y-1 mb-2">
                    <div className="flex justify-between">
                      <span className="text-gray-500 dark:text-gray-400">
                        {window.windowSizeMinutes}min window
                      </span>
                      <span className="font-medium">{window.current} requests</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 dark:text-gray-400">Reset in</span>
                      <span className="text-xs">{window.resetInSeconds}s</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Warning Message */}
            {getUsagePercentage() >= 90 && (
              <div className="p-2 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded text-xs text-orange-800 dark:text-orange-200">
                <strong>Warning:</strong> You're approaching the rate limit. Requests may be throttled.
              </div>
            )}

            {getUsagePercentage() >= 100 && (
              <div className="p-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded text-xs text-red-800 dark:text-red-200">
                <strong>Rate Limited:</strong> You've exceeded the request limit. Wait for the window to reset.
              </div>
            )}

            {/* Redis Error */}
            {status?.redis?.error && (
              <div className="p-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded text-xs text-red-800 dark:text-red-200">
                <strong>Redis Error:</strong> {status.redis.error}
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-4">
            <div className="text-sm text-gray-500 dark:text-gray-400">Loading rate limit status...</div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}