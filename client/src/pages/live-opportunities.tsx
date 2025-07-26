import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { formatCurrency, formatPercentage } from '@/utils/format';
import { 
  Zap, 
  Clock, 
  TrendingUp, 
  Target, 
  Timer, 
  Flame,
  ExternalLink,
  Calculator,
  AlertTriangle
} from 'lucide-react';

interface LiveOpportunity {
  id: string;
  sport: string;
  event: string;
  market: string;
  profitMargin: number;
  timeToExpiry: number;
  confidence: 'high' | 'medium' | 'low';
  stakes: Array<{
    bookmaker: string;
    odds: number;
    stake: number;
  }>;
}

export default function LiveOpportunities() {
  const [filter, setFilter] = useState('all');
  const [minProfit, setMinProfit] = useState('');
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Fetch live opportunities
  const { data: opportunities = [], isLoading } = useQuery({
    queryKey: ['/api/live-opportunities', filter, minProfit],
    refetchInterval: autoRefresh ? 2000 : false, // 2 second refresh
  });

  // Mock data for demo
  const mockOpportunities: LiveOpportunity[] = [
    {
      id: '1',
      sport: 'Football',
      event: 'Manchester City vs Arsenal',
      market: 'Match Winner',
      profitMargin: 4.2,
      timeToExpiry: 180, // 3 minutes
      confidence: 'high',
      stakes: [
        { bookmaker: 'Bet365', odds: 2.10, stake: 476 },
        { bookmaker: 'Pinnacle', odds: 4.50, stake: 222 }
      ]
    },
    {
      id: '2', 
      sport: 'Basketball',
      event: 'Lakers vs Warriors',
      market: 'Over/Under 220.5',
      profitMargin: 2.8,
      timeToExpiry: 45, // 45 seconds - URGENT!
      confidence: 'medium',
      stakes: [
        { bookmaker: 'FanDuel', odds: 1.90, stake: 526 },
        { bookmaker: 'DraftKings', odds: 2.05, stake: 488 }
      ]
    }
  ];

  const formatTimeToExpiry = (seconds: number) => {
    if (seconds < 60) return `${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}m ${remainingSeconds}s`;
  };

  const getUrgencyColor = (seconds: number) => {
    if (seconds < 60) return 'text-red-400 animate-pulse';
    if (seconds < 300) return 'text-yellow-400';
    return 'text-green-400';
  };

  return (
    <div className="min-h-screen bg-oddsjam-navy p-6">
      {/* Header Card */}
      <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm mb-6">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Zap className="w-8 h-8 text-oddsjam-accent" />
              <div>
                <CardTitle className="text-2xl font-bold text-white">Live Opportunities</CardTitle>
                <p className="text-gray-300">Real-time trading floor • Updated {lastUpdate.toLocaleTimeString()}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="border-green-400 text-green-400">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                LIVE FEED
              </Badge>
              <Button 
                variant={autoRefresh ? "default" : "outline"} 
                size="sm"
                onClick={() => setAutoRefresh(!autoRefresh)}
                className="oddsjam-button"
              >
                {autoRefresh ? 'Auto ON' : 'Auto OFF'}
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Quick Filters */}
      <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm mb-6">
        <CardContent className="p-6">
          <div className="flex items-center space-x-4">
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-48 bg-white/5 border-white/10">
                <SelectValue placeholder="Filter by urgency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Opportunities</SelectItem>
                <SelectItem value="urgent">⚡ Urgent (&lt;1min)</SelectItem>
                <SelectItem value="hot">🔥 Hot (&lt;5min)</SelectItem>
                <SelectItem value="high-profit">💰 High Profit (&gt;3%)</SelectItem>
              </SelectContent>
            </Select>
            
            <Input
              placeholder="Min profit %"
              value={minProfit}
              onChange={(e) => setMinProfit(e.target.value)}
              className="w-32 bg-white/5 border-white/10 text-white"
            />
            
            <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
              <Target className="w-4 h-4 mr-2" />
              Smart Filter
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Live Opportunities Grid */}
      <div className="grid grid-cols-1 gap-4">
        {mockOpportunities.map((opportunity) => (
          <Card key={opportunity.id} className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm hover:bg-white/10 transition-all">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <Badge variant="outline" className="border-blue-400 text-blue-400">
                    {opportunity.sport}
                  </Badge>
                  <Badge 
                    variant="outline" 
                    className={`border-${opportunity.confidence === 'high' ? 'green' : opportunity.confidence === 'medium' ? 'yellow' : 'red'}-400 text-${opportunity.confidence === 'high' ? 'green' : opportunity.confidence === 'medium' ? 'yellow' : 'red'}-400`}
                  >
                    {opportunity.confidence.toUpperCase()}
                  </Badge>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <div className="text-2xl font-bold text-oddsjam-accent">
                      {formatPercentage(opportunity.profitMargin / 100)}
                    </div>
                    <div className="text-gray-400 text-sm">Profit Margin</div>
                  </div>
                  
                  <div className="text-right">
                    <div className={`text-xl font-bold ${getUrgencyColor(opportunity.timeToExpiry)}`}>
                      <Timer className="w-4 h-4 inline mr-1" />
                      {formatTimeToExpiry(opportunity.timeToExpiry)}
                    </div>
                    <div className="text-gray-400 text-sm">Time Left</div>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <h3 className="text-lg font-semibold text-white mb-1">{opportunity.event}</h3>
                <p className="text-gray-300">{opportunity.market}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                {opportunity.stakes.map((stake, index) => (
                  <div key={index} className="bg-white/5 rounded-lg p-3 border border-white/10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-white">{stake.bookmaker}</span>
                      <span className="text-oddsjam-accent font-bold">{stake.odds}</span>
                    </div>
                    <div className="text-gray-300">
                      Stake: <span className="text-white font-semibold">{formatCurrency(stake.stake)}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Calculator className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-400 text-sm">
                    Total Stake: {formatCurrency(opportunity.stakes.reduce((sum, s) => sum + s.stake, 0))}
                  </span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-white/20 text-white hover:bg-white/10"
                  >
                    <Calculator className="w-4 h-4 mr-1" />
                    Calculate
                  </Button>
                  <Button 
                    size="sm" 
                    className="oddsjam-button"
                    disabled={opportunity.timeToExpiry < 30}
                  >
                    {opportunity.timeToExpiry < 30 ? (
                      <>
                        <AlertTriangle className="w-4 h-4 mr-1" />
                        Too Late
                      </>
                    ) : (
                      <>
                        <Flame className="w-4 h-4 mr-1" />
                        Execute
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Stats */}
      <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm mt-6">
        <CardHeader>
          <CardTitle className="text-white">Trading Session Stats</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-oddsjam-accent">47</div>
              <div className="text-gray-300">Opportunities Seen</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">12</div>
              <div className="text-gray-300">Executed Today</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-400">8.2s</div>
              <div className="text-gray-300">Avg Execution Time</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">€2,847</div>
              <div className="text-gray-300">Session P&L</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}