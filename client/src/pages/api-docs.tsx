import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ExternalLink, CheckCircle, XCircle, Clock, Activity, Shield } from 'lucide-react';

interface CircuitBreakerStatus {
  state: 'closed' | 'open' | 'half-open';
  stats: {
    success: number;
    failures: number;
    total: number;
  };
}

interface ServiceHealth {
  [service: string]: boolean;
}

export default function ApiDocsPage() {
  const [circuitBreakerStatus, setCircuitBreakerStatus] = useState<any>(null);
  const [serviceHealth, setServiceHealth] = useState<ServiceHealth>({});
  const [loading, setLoading] = useState(false);

  const fetchCircuitBreakerStatus = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/circuit-breaker/status');
      if (response.ok) {
        const data = await response.json();
        setCircuitBreakerStatus(data);
      }
    } catch (error) {
      console.error('Failed to fetch circuit breaker status:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchServiceHealth = async () => {
    try {
      const response = await fetch('/api/circuit-breaker/health');
      if (response.ok) {
        const data = await response.json();
        setServiceHealth(data.services || {});
      }
    } catch (error) {
      console.error('Failed to fetch service health:', error);
    }
  };

  useEffect(() => {
    fetchCircuitBreakerStatus();
    fetchServiceHealth();
    
    // Refresh every 10 seconds
    const interval = setInterval(() => {
      fetchCircuitBreakerStatus();
      fetchServiceHealth();
    }, 10000);
    
    return () => clearInterval(interval);
  }, []);

  const getStateColor = (state: string) => {
    switch (state) {
      case 'closed': return 'bg-green-500';
      case 'open': return 'bg-red-500';
      case 'half-open': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  const getStateIcon = (state: string) => {
    switch (state) {
      case 'closed': return <CheckCircle className="w-4 h-4" />;
      case 'open': return <XCircle className="w-4 h-4" />;
      case 'half-open': return <Clock className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-8 text-center">
            <ExternalLink className="w-12 h-12 text-[#00d4aa] mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-white mb-4">API Documentation & Monitoring</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Comprehensive API documentation and real-time system monitoring with circuit breaker protection.
            </p>
            <div className="flex justify-center items-center gap-3 mt-6">
              <Button
                variant="outline"
                onClick={() => window.open('/docs', '_blank')}
                className="flex items-center gap-2 bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                <ExternalLink className="w-4 h-4" />
                Open Swagger UI
              </Button>
              
              <Button
                variant="outline"
                onClick={() => window.open('/openapi.json', '_blank')}
                className="flex items-center gap-2 bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                <ExternalLink className="w-4 h-4" />
                OpenAPI Spec
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="max-w-6xl mx-auto space-y-8">

        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList className="bg-white/10 border-white/20">
            <TabsTrigger value="overview" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Overview</TabsTrigger>
            <TabsTrigger value="circuit-breakers" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Circuit Breakers</TabsTrigger>
            <TabsTrigger value="health" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Service Health</TabsTrigger>
          </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-white">API Documentation</CardTitle>
                <ExternalLink className="h-4 w-4 text-gray-300" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">Swagger UI</div>
                <p className="text-xs text-gray-300">
                  Interactive API testing interface available at /docs
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Circuit Breakers</CardTitle>
                <Shield className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {circuitBreakerStatus ? 
                    Object.keys(circuitBreakerStatus.circuitBreakers || {}).length : 
                    '...'
                  }
                </div>
                <p className="text-xs text-muted-foreground">
                  Active circuit breakers protecting external services
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Service Health</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {Object.values(serviceHealth).filter(Boolean).length} / {Object.keys(serviceHealth).length}
                </div>
                <p className="text-xs text-muted-foreground">
                  Healthy services out of total monitored
                </p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>API Features</CardTitle>
              <CardDescription>
                Overview of implemented API features and integrations
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold">OpenAPI & Documentation</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Automatic OpenAPI 3.0 specification generation</li>
                    <li>• Interactive Swagger UI at /docs</li>
                    <li>• JSON specification available at /openapi.json</li>
                    <li>• Comprehensive API endpoint documentation</li>
                  </ul>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-semibold">Circuit Breaker Pattern</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Resilient bookmaker API integration</li>
                    <li>• Automatic failover and retry mechanisms</li>
                    <li>• Real-time status monitoring</li>
                    <li>• Graceful degradation for external services</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="circuit-breakers" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Circuit Breaker Status</h2>
            <Button 
              variant="outline" 
              size="sm"
              onClick={fetchCircuitBreakerStatus}
              disabled={loading}
            >
              {loading ? 'Refreshing...' : 'Refresh'}
            </Button>
          </div>

          {circuitBreakerStatus ? (
            <div className="space-y-4">
              {/* Odds Circuit Breaker */}
              {circuitBreakerStatus.circuitBreakers.odds && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      {getStateIcon(circuitBreakerStatus.circuitBreakers.odds.state)}
                      Odds API Circuit Breaker
                      <Badge className={getStateColor(circuitBreakerStatus.circuitBreakers.odds.state)}>
                        {circuitBreakerStatus.circuitBreakers.odds.state}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <div className="text-2xl font-bold text-green-600">
                          {circuitBreakerStatus.circuitBreakers.odds.stats.success || 0}
                        </div>
                        <p className="text-xs text-muted-foreground">Successful Calls</p>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-red-600">
                          {circuitBreakerStatus.circuitBreakers.odds.stats.failures || 0}
                        </div>
                        <p className="text-xs text-muted-foreground">Failed Calls</p>
                      </div>
                      <div>
                        <div className="text-2xl font-bold">
                          {circuitBreakerStatus.circuitBreakers.odds.stats.total || 0}
                        </div>
                        <p className="text-xs text-muted-foreground">Total Calls</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Bookmaker Circuit Breakers */}
              {circuitBreakerStatus.circuitBreakers.bookmakers && Object.entries(circuitBreakerStatus.circuitBreakers.bookmakers).map(([bookmaker, status]: [string, any]) => (
                <Card key={bookmaker}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      {getStateIcon(status.state)}
                      {bookmaker.charAt(0).toUpperCase() + bookmaker.slice(1)} Bookmaker
                      <Badge className={getStateColor(status.state)}>
                        {status.state}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <div className="text-2xl font-bold text-green-600">
                          {status.stats.success || 0}
                        </div>
                        <p className="text-xs text-muted-foreground">Successful Calls</p>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-red-600">
                          {status.stats.failures || 0}
                        </div>
                        <p className="text-xs text-muted-foreground">Failed Calls</p>
                      </div>
                      <div>
                        <div className="text-2xl font-bold">
                          {status.stats.total || 0}
                        </div>
                        <p className="text-xs text-muted-foreground">Total Calls</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="flex items-center justify-center py-8">
                <div className="text-center">
                  <Activity className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-muted-foreground">Loading circuit breaker status...</p>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="health" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Service Health Check</h2>
            <Button 
              variant="outline" 
              size="sm"
              onClick={fetchServiceHealth}
            >
              Refresh Health
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(serviceHealth).map(([service, isHealthy]) => (
              <Card key={service}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {service.charAt(0).toUpperCase() + service.slice(1)}
                  </CardTitle>
                  {isHealthy ? (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-500" />
                  )}
                </CardHeader>
                <CardContent>
                  <div className={`text-2xl font-bold ${isHealthy ? 'text-green-600' : 'text-red-600'}`}>
                    {isHealthy ? 'Healthy' : 'Unhealthy'}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Service status: {isHealthy ? 'Available' : 'Unavailable'}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {Object.keys(serviceHealth).length === 0 && (
            <Card>
              <CardContent className="flex items-center justify-center py-8">
                <div className="text-center">
                  <Activity className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-muted-foreground">No health data available</p>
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