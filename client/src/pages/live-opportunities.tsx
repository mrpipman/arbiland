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
// import { BettingTypeTabs } from '@/components/BettingTypeTabs';
// import { CalculatorModal } from '@/components/CalculatorModal';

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
  const [calculatorModal, setCalculatorModal] = useState<{isOpen: boolean, opportunity: LiveOpportunity | null}>({
    isOpen: false,
    opportunity: null
  });

  // Fetch live opportunities
  const { data: opportunities = [], isLoading } = useQuery({
    queryKey: ['/api/live-opportunities', filter, minProfit],
    refetchInterval: autoRefresh ? 2000 : false, // 2 second refresh
  });

  // Enhanced mock data for Speed Trading Floor
  const mockOpportunities: LiveOpportunity[] = [
    {
      id: '1',
      sport: 'Tennis',
      event: 'Djokovic vs Alcaraz - Set 2',
      market: 'Next Game Winner',
      profitMargin: 6.8,
      timeToExpiry: 23, // 23 seconds - EXTREMELY URGENT!
      confidence: 'high',
      stakes: [
        { bookmaker: 'Bet365', odds: 1.87, stake: 534 },
        { bookmaker: 'Pinnacle', odds: 2.15, stake: 465 }
      ]
    },
    {
      id: '2', 
      sport: 'Basketball',
      event: 'Lakers vs Warriors - Q3',
      market: 'Next Basket',
      profitMargin: 4.1,
      timeToExpiry: 58, // 58 seconds - URGENT!
      confidence: 'high',
      stakes: [
        { bookmaker: 'FanDuel', odds: 1.92, stake: 521 },
        { bookmaker: 'DraftKings', odds: 2.08, stake: 481 }
      ]
    },
    {
      id: '3', 
      sport: 'Football',
      event: 'Man City vs Liverpool - Live',
      market: 'Next Goal 10 mins',
      profitMargin: 5.3,
      timeToExpiry: 142, // 2m 22s
      confidence: 'medium',
      stakes: [
        { bookmaker: 'William Hill', odds: 2.25, stake: 444 },
        { bookmaker: 'Betfair', odds: 1.83, stake: 546 }
      ]
    },
    {
      id: '4', 
      sport: 'Ice Hockey',
      event: 'Rangers vs Bruins - P2',
      market: 'Next Power Play',
      profitMargin: 3.7,
      timeToExpiry: 89, // 1m 29s
      confidence: 'medium',
      stakes: [
        { bookmaker: 'Betway', odds: 2.40, stake: 417 },
        { bookmaker: '888Sport', odds: 1.75, stake: 571 }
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
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Card */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Zap className="w-8 h-8 text-[#00d4aa]" />
              <div>
                <CardTitle className="text-2xl font-bold text-white">Speed Trading Floor</CardTitle>
                <p className="text-gray-300">High-frequency arbitrage • Millisecond execution • Updated {lastUpdate.toLocaleTimeString()}</p>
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
                className="bg-[#00d4aa] hover:bg-[#00c199] text-white"
              >
                {autoRefresh ? 'Auto ON' : 'Auto OFF'}
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

        {/* Quick Filters */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
        <CardContent className="p-6">
          <div className="flex items-center space-x-4">
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-48 bg-white/5 border-white/10">
                <SelectValue placeholder="Filter by urgency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Opportunities</SelectItem>
                <SelectItem value="critical">🚨 Critical (&lt;30sec)</SelectItem>
                <SelectItem value="urgent">⚡ Urgent (&lt;1min)</SelectItem>
                <SelectItem value="hot">🔥 Hot (&lt;2min)</SelectItem>
                <SelectItem value="high-profit">💰 High Profit (&gt;5%)</SelectItem>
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

        {/* Betting Type Tabs - Terza sezione */}
        {/* <BettingTypeTabs currentPage="live" /> */}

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
                    <div className="text-2xl font-bold text-[#00d4aa]">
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
                      <span className="text-[#00d4aa] font-bold">{stake.odds}</span>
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
                    onClick={() => {
                      setCalculatorModal({ isOpen: true, opportunity });
                    }}
                  >
                    <Calculator className="w-4 h-4 mr-1" />
                    Calculate
                  </Button>
                  <Button 
                    size="sm" 
                    className="bg-[#00d4aa] hover:bg-[#00c199] text-white"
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
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white">Trading Session Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-red-400">137</div>
                <div className="text-gray-300">Live Opportunities</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">89</div>
                <div className="text-gray-300">Speed Executions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">1.7s</div>
                <div className="text-gray-300">Fastest Execution</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400">€4,128</div>
                <div className="text-gray-300">Today's Speed P&L</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Calculator Modal */}
        {/* {calculatorModal.opportunity && (
          <CalculatorModal
            isOpen={calculatorModal.isOpen}
            onClose={() => setCalculatorModal({ isOpen: false, opportunity: null })}
            opportunity={calculatorModal.opportunity}
          />
        )} */}
      </div>
    </div>
  );
}