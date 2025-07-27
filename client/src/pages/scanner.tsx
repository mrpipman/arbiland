import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { AlertCircle, Calculator, TrendingUp, Zap, Activity, Clock } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { apiRequest } from '@/lib/queryClient';
import { toast } from '@/hooks/use-toast';

interface SureBet {
  id: number;
  marketId: number;
  sport: string;
  league: string;
  eventName: string;
  profitMargin: string;
  totalStake: string;
  expectedProfit: string;
  isLive: boolean;
  provider: string;
  expiresAt: string;
  legs: Array<{
    selection: string;
    odds: number;
    bookmakerId: number;
    stake: string;
    expectedReturn: string;
  }>;
}

interface DutchCalculation {
  totalStake: number;
  totalReturn: number;
  profit: number;
  profitMargin: number;
  legs: Array<{
    selection: string;
    bookmaker: string;
    odds: number;
    stake: number;
    potentialReturn: number;
    stakePercentage: number;
  }>;
}

export default function ScannerPage() {
  const [selectedSureBet, setSelectedSureBet] = useState<SureBet | null>(null);
  const [bankroll, setBankroll] = useState(100);
  const [calculationMethod, setCalculationMethod] = useState<'equal_profit' | 'kelly_criterion'>('equal_profit');
  const [kellyFraction, setKellyFraction] = useState(0.25);
  const [filters, setFilters] = useState({
    sport: '',
    league: '',
    minProfit: ''
  });
  const [isConnected, setIsConnected] = useState(false);
  const [realtimeData, setRealtimeData] = useState<Array<{
    provider: string;
    timestamp: string;
    odds?: Array<any>;
  }>>([]);

  const queryClient = useQueryClient();

  // Fetch SureBets
  const { data: sureBetsData, isLoading: sureBetsLoading } = useQuery({
    queryKey: ['/api/surebets', filters],
    queryFn: () => {
      const params = new URLSearchParams();
      if (filters.sport) params.append('sport', filters.sport);
      if (filters.league) params.append('league', filters.league);
      if (filters.minProfit) params.append('minProfit', filters.minProfit);
      
      return fetch(`/api/surebets?${params.toString()}`).then(res => res.json());
    },
    refetchInterval: 5000, // Refresh every 5 seconds
  });

  // Calculate stakes mutation
  const calculateStakesMutation = useMutation({
    mutationFn: async ({ sureBetId, method }: { sureBetId: number; method: string }) => {
      if (method === 'kelly_criterion') {
        return apiRequest('POST', `/api/surebets/${sureBetId}/kelly-stakes`, {
          bankroll, 
          kellyFraction
        });
      } else {
        return apiRequest('POST', `/api/surebets/${sureBetId}/calculate-stakes`, {
          bankroll, 
          method: 'equal_profit'
        });
      }
    },
    onSuccess: (data) => {
      toast({
        title: "Stakes Calculated",
        description: `${calculationMethod === 'kelly_criterion' ? 'Kelly Criterion' : 'Dutch'} stakes calculated successfully`,
      });
    },
    onError: (error: any) => {
      toast({
        title: "Calculation Failed",
        description: error.message || "Failed to calculate stakes",
        variant: "destructive"
      });
    }
  });

  // WebSocket connection for real-time updates
  useEffect(() => {
    let ws: WebSocket | null = null;
    let reconnectTimeout: NodeJS.Timeout | null = null;

    const connect = () => {
      try {
        const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
        const wsUrl = `${protocol}//${window.location.host}/ws`;
        
        ws = new WebSocket(wsUrl);

        ws.onopen = () => {
          setIsConnected(true);
          console.log('[Scanner] Connected to WebSocket');
          
          // Send subscription message
          ws?.send(JSON.stringify({
            type: 'subscribe',
            channel: 'scanner'
          }));
        };

        ws.onmessage = (event) => {
          try {
            const message = JSON.parse(event.data);
            
            switch (message.type) {
              case 'connected':
                console.log('[Scanner] WebSocket connected:', message.message);
                break;
              case 'heartbeat':
                console.log('[Scanner] Heartbeat received');
                break;
              case 'odds_update':
                setRealtimeData(prev => [...prev.slice(-20), {
                  provider: message.data?.provider || 'Unknown',
                  timestamp: message.timestamp || new Date().toISOString(),
                  odds: message.data?.odds || []
                }]);
                break;
              case 'surebet_found':
                queryClient.invalidateQueries({ queryKey: ['/api/surebets'] });
                toast({
                  title: "New SureBet Found!",
                  description: `${message.data?.sureBet?.eventName || 'Unknown event'}: ${message.data?.profitMargin || '0'}% profit`,
                });
                break;
              default:
                console.log('[Scanner] Unknown message type:', message.type);
            }
          } catch (error) {
            console.error('[Scanner] WebSocket message error:', error);
          }
        };

        ws.onclose = (event) => {
          setIsConnected(false);
          console.log(`[Scanner] WebSocket closed: ${event.code} - ${event.reason}`);
          
          // Attempt to reconnect after 3 seconds
          reconnectTimeout = setTimeout(() => {
            console.log('[Scanner] Attempting to reconnect...');
            connect();
          }, 3000);
        };

        ws.onerror = (error) => {
          console.error('[Scanner] WebSocket error:', error);
          setIsConnected(false);
        };

      } catch (error) {
        console.error('[Scanner] Error creating WebSocket:', error);
        setIsConnected(false);
      }
    };

    connect();

    return () => {
      if (reconnectTimeout) {
        clearTimeout(reconnectTimeout);
      }
      if (ws) {
        ws.close();
      }
    };
  }, [queryClient, toast]);

  const sureBets = sureBetsData?.sureBets || [];
  const calculation = calculateStakesMutation.data as DutchCalculation | undefined;

  const handleCalculateStakes = (sureBet: SureBet) => {
    setSelectedSureBet(sureBet);
    calculateStakesMutation.mutate({
      sureBetId: sureBet.id,
      method: calculationMethod
    });
  };

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Page Header Card */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white">SureBet Scanner</h1>
                <p className="text-gray-300 text-sm mt-1">Real-time arbitrage opportunities with Dutch betting calculations</p>
              </div>
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} />
                <span className="text-sm text-gray-300">
                  {isConnected ? 'Connected' : 'Disconnected'}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="surebets" className="space-y-6">
          <TabsList className="bg-white/10 border-white/20 grid w-full grid-cols-3">
            <TabsTrigger value="surebets" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">SureBets</TabsTrigger>
            <TabsTrigger value="calculator" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Stakes Calculator</TabsTrigger>
            <TabsTrigger value="realtime" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Real-time Feed</TabsTrigger>
          </TabsList>

        {/* SureBets Tab */}
        <TabsContent value="surebets" className="space-y-4">
          {/* Filters */}
          <Card className="oddsjam-card">
            <CardHeader>
              <CardTitle className="text-lg text-oddsjam-text-primary">Filters</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="sport-filter">Sport</Label>
                  <Input
                    id="sport-filter"
                    placeholder="e.g., Football"
                    value={filters.sport}
                    onChange={(e) => setFilters(prev => ({ ...prev, sport: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="league-filter">League</Label>
                  <Input
                    id="league-filter"
                    placeholder="e.g., Premier League"
                    value={filters.league}
                    onChange={(e) => setFilters(prev => ({ ...prev, league: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="profit-filter">Min Profit %</Label>
                  <Input
                    id="profit-filter"
                    type="number"
                    placeholder="e.g., 2.5"
                    value={filters.minProfit}
                    onChange={(e) => setFilters(prev => ({ ...prev, minProfit: e.target.value }))}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* SureBets List */}
          <div className="grid gap-4">
            {sureBetsLoading ? (
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-center">
                    <Activity className="h-6 w-6 animate-spin mr-2" />
                    Scanning for arbitrage opportunities...
                  </div>
                </CardContent>
              </Card>
            ) : sureBets.length === 0 ? (
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  No SureBets found with current filters. Try adjusting your criteria or wait for new opportunities.
                </AlertDescription>
              </Alert>
            ) : (
              sureBets.map((sureBet: SureBet) => (
                <Card key={sureBet.id} className="oddsjam-card hover:shadow-oddsjam transition-all">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg text-oddsjam-text-primary">{sureBet.eventName}</CardTitle>
                        <CardDescription className="text-oddsjam-text-secondary">
                          {sureBet.sport} • {sureBet.league} • {sureBet.provider}
                        </CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        {sureBet.isLive && (
                          <Badge className="animate-pulse bg-red-500 text-white">
                            <Activity className="h-3 w-3 mr-1" />
                            LIVE
                          </Badge>
                        )}
                        <Badge className="bg-oddsjam-success text-white">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          {parseFloat(sureBet.profitMargin).toFixed(2)}% profit
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Legs */}
                      <div className="grid gap-2">
                        {sureBet.legs.map((leg, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-muted rounded">
                            <span className="font-medium">{leg.selection}</span>
                            <div className="flex items-center gap-2">
                              <Badge variant="outline">{leg.odds.toFixed(2)}</Badge>
                              <span className="text-sm text-muted-foreground">Bookmaker {leg.bookmakerId}</span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <Separator />

                      {/* Actions */}
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-muted-foreground">
                          <Clock className="h-4 w-4 inline mr-1" />
                          Expires: {new Date(sureBet.expiresAt).toLocaleTimeString()}
                        </div>
                        <Button 
                          onClick={() => handleCalculateStakes(sureBet)}
                          disabled={calculateStakesMutation.isPending}
                        >
                          <Calculator className="h-4 w-4 mr-2" />
                          Calculate Stakes
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </TabsContent>

        {/* Stakes Calculator Tab */}
        <TabsContent value="calculator" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Configuration */}
            <Card className="oddsjam-card">
              <CardHeader>
                <CardTitle className="text-oddsjam-text-primary">Calculation Settings</CardTitle>
                <CardDescription className="text-oddsjam-text-secondary">Configure your bankroll and calculation method</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="bankroll">Total Bankroll ($)</Label>
                  <Input
                    id="bankroll"
                    type="number"
                    value={bankroll}
                    onChange={(e) => setBankroll(parseFloat(e.target.value) || 0)}
                    min="1"
                    step="1"
                  />
                </div>

                <div>
                  <Label htmlFor="method">Calculation Method</Label>
                  <Select value={calculationMethod} onValueChange={(value: any) => setCalculationMethod(value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="equal_profit">Dutch Betting (Equal Profit)</SelectItem>
                      <SelectItem value="kelly_criterion">Kelly Criterion</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {calculationMethod === 'kelly_criterion' && (
                  <div>
                    <Label htmlFor="kelly-fraction">Kelly Fraction</Label>
                    <Input
                      id="kelly-fraction"
                      type="number"
                      value={kellyFraction}
                      onChange={(e) => setKellyFraction(parseFloat(e.target.value) || 0)}
                      min="0.01"
                      max="1"
                      step="0.01"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Fraction of Kelly recommendation (0.25 = 25% of full Kelly)
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Results */}
            <Card className="oddsjam-card">
              <CardHeader>
                <CardTitle className="text-oddsjam-text-primary">Calculation Results</CardTitle>
                <CardDescription className="text-oddsjam-text-secondary">
                  {selectedSureBet ? selectedSureBet.eventName : 'Select a SureBet to calculate stakes'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {calculation ? (
                  <div className="space-y-4">
                    {/* Summary */}
                    <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded">
                      <div>
                        <div className="text-sm text-muted-foreground">Total Stake</div>
                        <div className="text-lg font-semibold">${calculation.totalStake.toFixed(2)}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Expected Profit</div>
                        <div className="text-lg font-semibold text-green-600">
                          ${calculation.profit.toFixed(2)} ({calculation.profitMargin.toFixed(2)}%)
                        </div>
                      </div>
                    </div>

                    {/* Legs breakdown */}
                    <div className="space-y-2">
                      <h4 className="font-medium">Stakes per Selection:</h4>
                      {calculation.legs.map((leg, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded">
                          <div>
                            <div className="font-medium">{leg.selection}</div>
                            <div className="text-sm text-muted-foreground">
                              {leg.bookmaker} • {leg.odds.toFixed(2)} odds
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold">${leg.stake.toFixed(2)}</div>
                            <div className="text-sm text-muted-foreground">
                              {leg.stakePercentage.toFixed(1)}% of bankroll
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Calculator className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p>No calculations yet</p>
                    <p className="text-sm">Select a SureBet and click "Calculate Stakes"</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Real-time Feed Tab */}
        <TabsContent value="realtime" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Live Odds Feed
              </CardTitle>
              <CardDescription>Real-time odds updates from multiple providers</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                {realtimeData.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Activity className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p>Waiting for real-time data...</p>
                    <p className="text-sm">Connect to the scanner to see live odds updates</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {realtimeData.slice().reverse().map((update, index) => (
                      <div key={index} className="p-3 border rounded text-sm">
                        <div className="flex items-center justify-between mb-1">
                          <Badge variant="outline">{update.provider}</Badge>
                          <span className="text-xs text-muted-foreground">{update.timestamp}</span>
                        </div>
                        <div className="text-muted-foreground">
                          {Array.isArray(update.odds) ? update.odds.length : 0} odds updated
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      </div>
    </div>
  );
}