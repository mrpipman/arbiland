import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Zap, 
  Calculator, 
  TrendingUp, 
  Activity,
  Clock,
  Target,
  Search,
  Filter
} from 'lucide-react';

// Inline format functions
const formatCurrency = (amount: number) => `€${amount.toLocaleString()}`;
const formatPercentage = (decimal: number) => `${(decimal * 100).toFixed(1)}%`;

interface ScannerOpportunity {
  id: string;
  sport: string;
  event: string;
  market: string;
  profitMargin: number;
  totalStake: number;
  expectedProfit: number;
  isLive: boolean;
  timeToExpiry: number;
  legs: Array<{
    selection: string;
    bookmaker: string;
    odds: number;
    stake: number;
    return: number;
  }>;
}

export default function Scanner() {
  const [sportFilter, setSportFilter] = useState('all');
  const [minProfit, setMinProfit] = useState('');
  const [maxStake, setMaxStake] = useState('');
  const [scanMode, setScanMode] = useState('auto');
  const [isScanning, setIsScanning] = useState(true);

  // Fetch scanner opportunities - REAL DATA INTEGRATION
  const { data: opportunities = [], isLoading } = useQuery<ScannerOpportunity[]>({
    queryKey: ['/api/scanner/opportunities', sportFilter, minProfit, maxStake],
    refetchInterval: isScanning ? 5000 : false, // 5 second refresh when scanning
  });

  // Enhanced fallback data (server handles primary data)
  const fallbackOpportunities: ScannerOpportunity[] = [
    {
      id: '1',
      sport: 'Football',
      event: 'Chelsea vs Manchester United',
      market: 'Match Winner',
      profitMargin: 4.7,
      totalStake: 1000,
      expectedProfit: 47,
      isLive: false,
      timeToExpiry: 7200, // 2 hours
      legs: [
        { selection: 'Chelsea Win', bookmaker: 'Bet365', odds: 2.10, stake: 476, return: 999.60 },
        { selection: 'Man United Win', bookmaker: 'William Hill', odds: 3.50, stake: 300, return: 1050 },
        { selection: 'Draw', bookmaker: 'Pinnacle', odds: 3.20, stake: 224, return: 716.80 }
      ]
    },
    {
      id: '2',
      sport: 'Tennis',
      event: 'Nadal vs Federer',
      market: 'Match Winner',
      profitMargin: 6.2,
      totalStake: 800,
      expectedProfit: 49.60,
      isLive: true,
      timeToExpiry: 1800, // 30 minutes
      legs: [
        { selection: 'Nadal Win', bookmaker: 'Betfair', odds: 1.85, stake: 432, return: 799.20 },
        { selection: 'Federer Win', bookmaker: 'Unibet', odds: 2.15, stake: 368, return: 791.20 }
      ]
    },
    {
      id: '3',
      sport: 'Basketball',
      event: 'Lakers vs Celtics',
      market: 'Total Points Over/Under',
      profitMargin: 3.4,
      totalStake: 1200,
      expectedProfit: 40.80,
      isLive: false,
      timeToExpiry: 14400, // 4 hours
      legs: [
        { selection: 'Over 215.5', bookmaker: 'FanDuel', odds: 1.95, stake: 615, return: 1199.25 },
        { selection: 'Under 215.5', bookmaker: 'DraftKings', odds: 2.05, stake: 585, return: 1199.25 }
      ]
    }
  ];

  const formatTimeToExpiry = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  const getStatusColor = (isLive: boolean, timeToExpiry: number) => {
    if (isLive) return 'text-red-400';
    if (timeToExpiry < 3600) return 'text-yellow-400';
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
                <Search className="w-8 h-8 text-[#00d4aa]" />
                <div>
                  <CardTitle className="text-2xl font-bold text-white">Opportunity Scanner</CardTitle>
                  <p className="text-gray-300">Real-time arbitrage detection • Multi-market analysis • Automated discovery</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Badge variant="outline" className={`${isScanning ? 'border-green-400 text-green-400' : 'border-gray-400 text-gray-400'}`}>
                  <div className={`w-2 h-2 rounded-full mr-2 ${isScanning ? 'bg-green-400 animate-pulse' : 'bg-gray-400'}`}></div>
                  {isScanning ? 'SCANNING' : 'PAUSED'}
                </Badge>
                <Button 
                  variant={isScanning ? "outline" : "default"} 
                  onClick={() => setIsScanning(!isScanning)}
                  className={isScanning ? "border-white/20 text-white hover:bg-white/10" : "bg-[#00d4aa] hover:bg-[#00c199] text-white"}
                >
                  {isScanning ? 'Pause' : 'Start'} Scan
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Scanner Controls */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="text-white text-sm font-medium block mb-2">Sport Filter:</label>
                <Select value={sportFilter} onValueChange={setSportFilter}>
                  <SelectTrigger className="bg-white/5 border-white/10">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Sports</SelectItem>
                    <SelectItem value="football">⚽ Football</SelectItem>
                    <SelectItem value="tennis">🎾 Tennis</SelectItem>
                    <SelectItem value="basketball">🏀 Basketball</SelectItem>
                    <SelectItem value="hockey">🏒 Ice Hockey</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="text-white text-sm font-medium block mb-2">Min Profit (€):</label>
                <Input
                  type="number"
                  placeholder="e.g. 20"
                  value={minProfit}
                  onChange={(e) => setMinProfit(e.target.value)}
                  className="bg-white/5 border-white/10 text-white"
                />
              </div>

              <div>
                <label className="text-white text-sm font-medium block mb-2">Max Stake (€):</label>
                <Input
                  type="number"
                  placeholder="e.g. 1000"
                  value={maxStake}
                  onChange={(e) => setMaxStake(e.target.value)}
                  className="bg-white/5 border-white/10 text-white"
                />
              </div>

              <div>
                <label className="text-white text-sm font-medium block mb-2">Scan Mode:</label>
                <Select value={scanMode} onValueChange={setScanMode}>
                  <SelectTrigger className="bg-white/5 border-white/10">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="auto">🔄 Auto (5s refresh)</SelectItem>
                    <SelectItem value="fast">⚡ Fast (2s refresh)</SelectItem>
                    <SelectItem value="manual">🎯 Manual</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Scanner Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Opportunities Found</p>
                  <p className="text-2xl font-bold text-green-400">127</p>
                  <p className="text-green-400 text-sm">Last 24h</p>
                </div>
                <Target className="w-8 h-8 text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Avg Profit Margin</p>
                  <p className="text-2xl font-bold text-blue-400">4.8%</p>
                  <p className="text-blue-400 text-sm">This session</p>
                </div>
                <TrendingUp className="w-8 h-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Markets Scanned</p>
                  <p className="text-2xl font-bold text-yellow-400">1,847</p>
                  <p className="text-yellow-400 text-sm">Real-time monitoring</p>
                </div>
                <Activity className="w-8 h-8 text-yellow-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Scan Speed</p>
                  <p className="text-2xl font-bold text-purple-400">2.3s</p>
                  <p className="text-purple-400 text-sm">Average cycle time</p>
                </div>
                <Clock className="w-8 h-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Opportunities List */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-white">Active Opportunities</CardTitle>
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-gray-400" />
                <span className="text-gray-400 text-sm">{opportunities.length} found</span>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {opportunities.map((opportunity: ScannerOpportunity) => (
                <Card key={opportunity.id} className="bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <Badge variant="outline" className="border-blue-400 text-blue-400">
                          {opportunity.sport}
                        </Badge>
                        <Badge 
                          variant="outline" 
                          className={`${getStatusColor(opportunity.isLive, opportunity.timeToExpiry)} border-current`}
                        >
                          {opportunity.isLive ? 'LIVE' : 'PRE-MATCH'}
                        </Badge>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-sm text-gray-400">Expires in</div>
                        <div className={`font-medium ${getStatusColor(opportunity.isLive, opportunity.timeToExpiry)}`}>
                          {formatTimeToExpiry(opportunity.timeToExpiry)}
                        </div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h3 className="text-lg font-semibold text-white mb-1">{opportunity.event}</h3>
                      <p className="text-gray-300">{opportunity.market}</p>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div className="bg-white/5 rounded-lg p-3 border border-white/10 text-center">
                        <div className="text-[#00d4aa] text-sm font-medium">Profit Margin</div>
                        <div className="text-white text-xl font-bold">{formatPercentage(opportunity.profitMargin / 100)}</div>
                      </div>
                      
                      <div className="bg-white/5 rounded-lg p-3 border border-white/10 text-center">
                        <div className="text-blue-400 text-sm font-medium">Total Stake</div>
                        <div className="text-white text-xl font-bold">{formatCurrency(opportunity.totalStake)}</div>
                      </div>
                      
                      <div className="bg-white/5 rounded-lg p-3 border border-white/10 text-center">
                        <div className="text-yellow-400 text-sm font-medium">Expected Profit</div>
                        <div className="text-white text-xl font-bold">{formatCurrency(opportunity.expectedProfit)}</div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="text-white text-sm font-medium mb-2">Betting Legs:</div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {opportunity.legs.map((leg: any, index: number) => (
                          <div key={index} className="bg-white/5 rounded p-2 border border-white/10">
                            <div className="flex items-center justify-between">
                              <div>
                                <div className="text-white font-medium text-sm">{leg.selection}</div>
                                <div className="text-gray-400 text-xs">{leg.bookmaker}</div>
                              </div>
                              <div className="text-right">
                                <div className="text-[#00d4aa] font-bold">{leg.odds}</div>
                                <div className="text-gray-300 text-xs">{formatCurrency(leg.stake)}</div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-400">
                        Scanner ID: <span className="text-white">{opportunity.id}</span>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className="border-white/20 text-white hover:bg-white/10">
                          <Calculator className="w-4 h-4 mr-1" />
                          Calculate
                        </Button>
                        <Button 
                          size="sm" 
                          className="bg-[#00d4aa] hover:bg-[#00c199] text-white"
                        >
                          <Zap className="w-4 h-4 mr-1" />
                          Trade Now
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}