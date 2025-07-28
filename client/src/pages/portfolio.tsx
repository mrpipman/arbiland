import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Briefcase, 
  TrendingUp, 
  DollarSign, 
  Target,
  BarChart3,
  PieChart,
  Calendar,
  Filter,
  Download,
  Plus
} from 'lucide-react';

// Inline format functions
const formatCurrency = (amount: number) => `€${amount.toLocaleString()}`;
const formatPercentage = (decimal: number) => `${(decimal * 100).toFixed(1)}%`;

interface PortfolioBet {
  id: string;
  date: string;
  sport: string;
  event: string;
  market: string;
  selection: string;
  bookmaker: string;
  odds: number;
  stake: number;
  status: 'pending' | 'won' | 'lost' | 'void';
  result?: number;
  profit?: number;
}

interface PortfolioStats {
  totalStaked: number;
  totalReturn: number;
  totalProfit: number;
  roi: number;
  winRate: number;
  totalBets: number;
  avgStake: number;
  bestWin: number;
  worstLoss: number;
  currentStreak: number;
}

export default function Portfolio() {
  const [timeframe, setTimeframe] = useState('30d');
  const [sportFilter, setSportFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // Fetch portfolio data
  const { data: portfolio, isLoading } = useQuery({
    queryKey: ['/api/portfolio', timeframe, sportFilter, statusFilter],
    refetchInterval: 30000, // 30 second refresh
  });

  // Enhanced mock portfolio data
  const mockStats: PortfolioStats = {
    totalStaked: 47850,
    totalReturn: 52340,
    totalProfit: 4490,
    roi: 9.4,
    winRate: 68.5,
    totalBets: 147,
    avgStake: 325,
    bestWin: 2847,
    worstLoss: -1240,
    currentStreak: 5
  };

  const mockBets: PortfolioBet[] = [
    {
      id: '1',
      date: '2024-07-28',
      sport: 'Football',
      event: 'Arsenal vs Chelsea',
      market: 'Match Winner',
      selection: 'Arsenal Win',
      bookmaker: 'Bet365',
      odds: 2.15,
      stake: 500,
      status: 'won',
      result: 1075,
      profit: 575
    },
    {
      id: '2',
      date: '2024-07-28',
      sport: 'Tennis',
      event: 'Djokovic vs Nadal',
      market: 'Match Winner',
      selection: 'Djokovic Win',
      bookmaker: 'Pinnacle',
      odds: 1.87,
      stake: 800,
      status: 'won',
      result: 1496,
      profit: 696
    },
    {
      id: '3',
      date: '2024-07-27',
      sport: 'Basketball',
      event: 'Lakers vs Warriors',
      market: 'Total Points Over',
      selection: 'Over 215.5',
      bookmaker: 'William Hill',
      odds: 1.95,
      stake: 400,
      status: 'lost',
      result: 0,
      profit: -400
    },
    {
      id: '4',
      date: '2024-07-27',
      sport: 'Football',
      event: 'Manchester United vs Liverpool',
      market: 'Both Teams To Score',
      selection: 'Yes',
      bookmaker: 'Betfair',
      odds: 1.73,
      stake: 600,
      status: 'won',
      result: 1038,
      profit: 438
    },
    {
      id: '5',
      date: '2024-07-26',
      sport: 'Ice Hockey',
      event: 'Rangers vs Bruins',
      market: 'Match Winner',
      selection: 'Rangers Win',
      bookmaker: 'Unibet',
      odds: 2.45,
      stake: 300,
      status: 'pending',
      result: 0,
      profit: 0
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'won': return 'text-green-400 border-green-400';
      case 'lost': return 'text-red-400 border-red-400';
      case 'pending': return 'text-yellow-400 border-yellow-400';
      case 'void': return 'text-gray-400 border-gray-400';
      default: return 'text-gray-400 border-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'won': return '✅';
      case 'lost': return '❌';
      case 'pending': return '⏳';
      case 'void': return '⚪';
      default: return '⚪';
    }
  };

  const filteredBets = mockBets.filter(bet => {
    const matchesSport = sportFilter === 'all' || bet.sport.toLowerCase() === sportFilter;
    const matchesStatus = statusFilter === 'all' || bet.status === statusFilter;
    return matchesSport && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Card */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Briefcase className="w-8 h-8 text-[#00d4aa]" />
                <div>
                  <CardTitle className="text-2xl font-bold text-white">Portfolio Tracker</CardTitle>
                  <p className="text-gray-300">Performance analysis • Bet tracking • Risk management</p>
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
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Portfolio Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Total Profit</p>
                  <p className="text-2xl font-bold text-green-400">{formatCurrency(mockStats.totalProfit)}</p>
                  <p className="text-green-400 text-sm">+{formatPercentage(mockStats.roi / 100)} ROI</p>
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
                  <p className="text-2xl font-bold text-blue-400">{formatPercentage(mockStats.winRate / 100)}</p>
                  <p className="text-blue-400 text-sm">{mockStats.totalBets} total bets</p>
                </div>
                <Target className="w-8 h-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Total Staked</p>
                  <p className="text-2xl font-bold text-yellow-400">{formatCurrency(mockStats.totalStaked)}</p>
                  <p className="text-yellow-400 text-sm">Avg: {formatCurrency(mockStats.avgStake)}</p>
                </div>
                <BarChart3 className="w-8 h-8 text-yellow-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Current Streak</p>
                  <p className="text-2xl font-bold text-purple-400">{mockStats.currentStreak}</p>
                  <p className="text-purple-400 text-sm">Consecutive wins</p>
                </div>
                <TrendingUp className="w-8 h-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="bets" className="space-y-6">
          <TabsList className="bg-white/5 border border-white/10">
            <TabsTrigger value="bets" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Recent Bets
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Analytics
            </TabsTrigger>
            <TabsTrigger value="performance" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Performance
            </TabsTrigger>
          </TabsList>

          <TabsContent value="bets" className="space-y-6">
            {/* Filters */}
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div>
                    <label className="text-white text-sm font-medium">Sport:</label>
                    <Select value={sportFilter} onValueChange={setSportFilter}>
                      <SelectTrigger className="ml-2 w-40 bg-white/5 border-white/10">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Sports</SelectItem>
                        <SelectItem value="football">⚽ Football</SelectItem>
                        <SelectItem value="tennis">🎾 Tennis</SelectItem>
                        <SelectItem value="basketball">🏀 Basketball</SelectItem>
                        <SelectItem value="ice hockey">🏒 Ice Hockey</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <label className="text-white text-sm font-medium">Status:</label>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className="ml-2 w-40 bg-white/5 border-white/10">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="won">✅ Won</SelectItem>
                        <SelectItem value="lost">❌ Lost</SelectItem>
                        <SelectItem value="pending">⏳ Pending</SelectItem>
                        <SelectItem value="void">⚪ Void</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex-1"></div>

                  <Button className="bg-[#00d4aa] hover:bg-[#00c199] text-white">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Bet
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Bets List */}
            <div className="space-y-4">
              {filteredBets.map((bet) => (
                <Card key={bet.id} className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm hover:bg-white/10 transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="text-2xl">{getStatusIcon(bet.status)}</div>
                        <div>
                          <h3 className="text-lg font-semibold text-white">{bet.event}</h3>
                          <p className="text-gray-400 text-sm">{bet.sport} • {bet.market}</p>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <Badge variant="outline" className={getStatusColor(bet.status)}>
                          {bet.status.toUpperCase()}
                        </Badge>
                        <div className="text-gray-400 text-sm mt-1">{bet.date}</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                        <div className="text-gray-400 text-xs">Selection</div>
                        <div className="text-white font-medium">{bet.selection}</div>
                        <div className="text-gray-400 text-xs">{bet.bookmaker}</div>
                      </div>
                      
                      <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                        <div className="text-gray-400 text-xs">Odds</div>
                        <div className="text-[#00d4aa] font-bold text-lg">{bet.odds}</div>
                      </div>
                      
                      <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                        <div className="text-gray-400 text-xs">Stake</div>
                        <div className="text-blue-400 font-bold">{formatCurrency(bet.stake)}</div>
                      </div>
                      
                      <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                        <div className="text-gray-400 text-xs">
                          {bet.status === 'pending' ? 'Potential Return' : 'Result'}
                        </div>
                        <div className={`font-bold ${
                          bet.status === 'won' ? 'text-green-400' : 
                          bet.status === 'lost' ? 'text-red-400' : 
                          'text-yellow-400'
                        }`}>
                          {bet.status === 'pending' 
                            ? formatCurrency(bet.stake * bet.odds)
                            : formatCurrency(bet.result || 0)
                          }
                        </div>
                      </div>
                    </div>

                    {bet.profit !== undefined && bet.status !== 'pending' && (
                      <div className="flex items-center justify-between">
                        <div className="text-gray-400 text-sm">
                          Profit/Loss: 
                          <span className={`ml-2 font-medium ${bet.profit > 0 ? 'text-green-400' : 'text-red-400'}`}>
                            {bet.profit > 0 ? '+' : ''}{formatCurrency(bet.profit)}
                          </span>
                        </div>
                        
                        <div className="text-gray-400 text-sm">
                          ROI: 
                          <span className={`ml-2 font-medium ${bet.profit > 0 ? 'text-green-400' : 'text-red-400'}`}>
                            {bet.profit > 0 ? '+' : ''}{formatPercentage(bet.profit / bet.stake)}
                          </span>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Performance Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="text-white font-medium">Profit Distribution</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Best Win:</span>
                        <span className="text-green-400 font-medium">{formatCurrency(mockStats.bestWin)}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Worst Loss:</span>
                        <span className="text-red-400 font-medium">{formatCurrency(mockStats.worstLoss)}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Average Stake:</span>
                        <span className="text-white font-medium">{formatCurrency(mockStats.avgStake)}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="text-white font-medium">Sport Breakdown</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Football</span>
                        <div className="flex items-center space-x-2">
                          <Progress value={40} className="w-20" />
                          <span className="text-white text-sm">40%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Tennis</span>
                        <div className="flex items-center space-x-2">
                          <Progress value={25} className="w-20" />
                          <span className="text-white text-sm">25%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Basketball</span>
                        <div className="flex items-center space-x-2">
                          <Progress value={20} className="w-20" />
                          <span className="text-white text-sm">20%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Others</span>
                        <div className="flex items-center space-x-2">
                          <Progress value={15} className="w-20" />
                          <span className="text-white text-sm">15%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Performance Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <PieChart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <div className="text-gray-300 mb-2">Performance Charts</div>
                  <div className="text-gray-400 text-sm">
                    Advanced performance visualization coming soon...
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}