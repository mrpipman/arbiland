
import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  TrendingUp, 
  TrendingDown, 
  Target, 
  Clock, 
  BarChart3,
  AlertTriangle,
  DollarSign,
  Activity
} from 'lucide-react';
import { formatCurrency, formatPercentage } from '@/utils/format';
import { apiRequest } from '@/lib/queryClient';

interface MiddleBet {
  id: string;
  percent: string;
  event: string;
  league: string;
  market: string;
  selection: string;
  odds: number;
  bookmaker: string;
  isLive: boolean;
  timeRemaining?: string;
}

interface TradingOpportunity {
  id: string;
  sport: string;
  event: string;
  market: string;
  roi: number;
  confidence: number;
  riskScore: number;
  expectedProfit: number;
  timeToExpiry: number;
  liquidity: number;
  bookmakers: Array<{
    name: string;
    odds: number;
    stake: number;
    maxStake: number;
  }>;
}

interface PortfolioStats {
  totalBalance: number;
  availableBalance: number;
  lockedBalance: number;
  todayPnL: number;
  weeklyPnL: number;
  monthlyROI: number;
  sharpeRatio: number;
  maxDrawdown: number;
}

function OpportunityCard({ opportunity }: { opportunity: TradingOpportunity }) {
  const getRiskColor = (risk: number) => {
    if (risk < 0.3) return 'text-success-600 bg-success-100';
    if (risk < 0.7) return 'text-warning-600 bg-warning-100';
    return 'text-error-600 bg-error-100';
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence > 0.8) return 'text-success-600';
    if (confidence > 0.6) return 'text-warning-600';
    return 'text-error-600';
  };

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg">{opportunity.event}</CardTitle>
            <p className="text-sm text-gray-600">{opportunity.sport} • {opportunity.market}</p>
          </div>
          <Badge className={getRiskColor(opportunity.riskScore)}>
            Risk: {Math.round(opportunity.riskScore * 100)}%
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <p className="text-sm text-gray-600">ROI</p>
            <p className="text-xl font-bold text-success-600">
              {formatPercentage(opportunity.roi)}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-gray-600">Expected Profit</p>
            <p className="text-xl font-bold text-gray-900">
              {formatCurrency(opportunity.expectedProfit)}
            </p>
          </div>
        </div>

        {/* Confidence & Time */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2">
            <Activity className="w-4 h-4" />
            <span>Confidence:</span>
            <span className={`font-medium ${getConfidenceColor(opportunity.confidence)}`}>
              {Math.round(opportunity.confidence * 100)}%
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4" />
            <span>{Math.round(opportunity.timeToExpiry / 60)} min left</span>
          </div>
        </div>

        {/* Liquidity Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Liquidity</span>
            <span>{formatCurrency(opportunity.liquidity)}</span>
          </div>
          <Progress value={Math.min(100, (opportunity.liquidity / 10000) * 100)} />
        </div>

        {/* Bookmaker Breakdown */}
        <div className="space-y-2">
          <p className="text-sm font-medium">Stake Distribution</p>
          {opportunity.bookmakers.map((bm, idx) => (
            <div key={idx} className="flex items-center justify-between text-sm">
              <span>{bm.name} @ {bm.odds}</span>
              <span className="font-mono">{formatCurrency(bm.stake)}</span>
            </div>
          ))}
        </div>

        <Button className="w-full" size="sm">
          Execute Trade
        </Button>
      </CardContent>
    </Card>
  );
}

function PortfolioOverview({ stats }: { stats: PortfolioStats }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Balance</p>
              <p className="text-2xl font-bold">{formatCurrency(stats.totalBalance)}</p>
            </div>
            <DollarSign className="w-8 h-8 text-primary-600" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Today P&L</p>
              <p className={`text-2xl font-bold ${stats.todayPnL >= 0 ? 'text-success-600' : 'text-error-600'}`}>
                {stats.todayPnL >= 0 ? '+' : ''}{formatCurrency(stats.todayPnL)}
              </p>
            </div>
            {stats.todayPnL >= 0 ? (
              <TrendingUp className="w-8 h-8 text-success-600" />
            ) : (
              <TrendingDown className="w-8 h-8 text-error-600" />
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Monthly ROI</p>
              <p className="text-2xl font-bold text-primary-600">
                {formatPercentage(stats.monthlyROI)}
              </p>
            </div>
            <BarChart3 className="w-8 h-8 text-primary-600" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Sharpe Ratio</p>
              <p className="text-2xl font-bold text-gray-900">
                {stats.sharpeRatio.toFixed(2)}
              </p>
            </div>
            <Target className="w-8 h-8 text-gray-600" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function TradingDashboard() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('middle-bets');

  // Sample Middle Bets data based on OddsJam structure
  const sampleMiddleBets: MiddleBet[] = [
    {
      id: '1',
      percent: '0.18%',
      event: 'Casper Ruud vs Cameron Norrie',
      league: 'Tennis | ATP',
      market: 'Game Spread',
      selection: 'Cameron Norrie +6.5',
      odds: -310,
      bookmaker: 'BET365',
      isLive: false,
      timeRemaining: 'Today at 4:00 PM'
    },
    {
      id: '2',
      percent: '0%',
      event: 'Essendon vs West Coast Eagles',
      league: 'Aussie Rules | AFL',
      market: 'Total Points',
      selection: 'Over 200.5',
      odds: +700,
      bookmaker: 'SPORTSBET',
      isLive: false,
      timeRemaining: 'Sat, May 4 at 12:30 PM'
    },
    {
      id: '3',
      percent: '-0.48%',
      event: 'Essendon vs West Coast Eagles',
      league: 'Aussie Rules | AFL',
      market: 'Total Points',
      selection: 'Under 201.5',
      odds: -360,
      bookmaker: 'TAB',
      isLive: false,
      timeRemaining: 'Sat, May 4 at 12:30 PM'
    },
    {
      id: '4',
      percent: '-0.74%',
      event: 'Port Adelaide vs Adelaide Crows',
      league: 'Aussie Rules | AFL',
      market: 'Total Points',
      selection: 'Over 143.5',
      odds: -750,
      bookmaker: 'LADBROKES',
      isLive: false,
      timeRemaining: 'Thu, May 2 at 10:30 AM'
    },
    {
      id: '5',
      percent: '-0.74%',
      event: 'North Melbourne vs St Kilda',
      league: 'Aussie Rules | AFL',
      market: 'Total Points',
      selection: 'Under 143.5',
      odds: +700,
      bookmaker: 'UNIBET',
      isLive: false,
      timeRemaining: 'Sat, May 4 at 8:35 AM'
    },
    {
      id: '6',
      percent: '-0.83%',
      event: 'Essendon vs West Coast Eagles',
      league: 'Aussie Rules | AFL',
      market: 'Total Points',
      selection: 'Under 201.5',
      odds: -700,
      bookmaker: 'POINTSBET',
      isLive: false,
      timeRemaining: 'Sat, May 4 at 12:10 PM'
    }
  ];

  const { data: opportunities = [] } = useQuery({
    queryKey: ['trading-opportunities', selectedFilter],
    queryFn: async (): Promise<TradingOpportunity[]> => {
      const response = await apiRequest('GET', `/api/trading/opportunities?filter=${selectedFilter}`);
      return response.json();
    },
    refetchInterval: 5000,
  });

  const { data: portfolioStats } = useQuery({
    queryKey: ['portfolio-stats'],
    queryFn: async (): Promise<PortfolioStats> => {
      const response = await apiRequest('GET', '/api/trading/portfolio/stats');
      return response.json();
    },
    refetchInterval: 30000,
  });

  return (
    <div className="min-h-screen p-6" style={{ backgroundColor: '#0B193D' }}>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-3xl font-bold text-white">Middle Bets</h1>
            <div className="flex items-center gap-2 text-sm text-white">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              Live Market Data
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="text-white border-gray-600 hover:bg-gray-700">
              <Activity className="w-4 h-4 mr-2" />
              Filters
            </Button>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Target className="w-4 h-4 mr-2" />
              Play
            </Button>
          </div>
        </div>

        {/* Betting Type Tabs */}
        <div className="flex items-center gap-4 border-b border-gray-600 pb-2">
          <button className="px-4 py-2 text-sm text-gray-300 border border-gray-600 rounded-md hover:bg-gray-700">
            Pre-match <span className="ml-2 bg-gray-700 px-2 py-1 rounded text-xs">197</span>
          </button>
          <button className="px-4 py-2 text-sm text-gray-300 border border-gray-600 rounded-md hover:bg-gray-700">
            Live (in-play)
          </button>
          <button className="px-4 py-2 text-sm text-gray-300 border border-gray-600 rounded-md hover:bg-gray-700">
            Hidden Bets
          </button>
        </div>

        {/* Middle Bets Table */}
        <div className="oddsjam-surface rounded-lg overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 p-4 border-b border-gray-600 text-sm font-medium text-white">
            <div className="col-span-1 text-center">PERCENT</div>
            <div className="col-span-3">EVENT</div>
            <div className="col-span-2">MARKET</div>
            <div className="col-span-3">BET & BOOKS</div>
            <div className="col-span-2">1-CLICK BET</div>
            <div className="col-span-1"></div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-gray-600">
            {sampleMiddleBets.map((bet) => (
              <div key={bet.id} className="grid grid-cols-12 gap-4 p-4 hover:bg-gray-700/30 transition-colors">
                {/* Percent Column */}
                <div className="col-span-1 flex items-center justify-center">
                  <div className={`px-2 py-1 rounded text-xs font-medium ${
                    bet.percent.startsWith('-') 
                      ? 'bg-red-900/30 text-red-400 border border-red-700' 
                      : bet.percent === '0%'
                      ? 'bg-gray-700 text-gray-300 border border-gray-600'
                      : 'bg-green-900/30 text-green-400 border border-green-700'
                  }`}>
                    {bet.percent}
                  </div>
                </div>

                {/* Event Column */}
                <div className="col-span-3">
                  <div className="text-white font-medium">{bet.timeRemaining}</div>
                  <div className="text-white font-semibold">{bet.event}</div>
                  <div className="text-gray-400 text-sm">{bet.league}</div>
                </div>

                {/* Market Column */}
                <div className="col-span-2 flex items-center">
                  <span className="text-white">{bet.market}</span>
                </div>

                {/* Bet & Books Column */}
                <div className="col-span-3">
                  <div className="text-white font-medium">{bet.selection}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`font-bold ${bet.odds > 0 ? 'text-green-400' : 'text-white'}`}>
                      {bet.odds > 0 ? `+${bet.odds}` : bet.odds}
                    </span>
                    <span className="bg-blue-600 text-white px-2 py-1 rounded text-xs font-medium">
                      {bet.bookmaker}
                    </span>
                  </div>
                </div>

                {/* 1-Click Bet Column */}
                <div className="col-span-2 flex items-center">
                  <Button 
                    size="sm" 
                    className="bg-primary text-primary-foreground hover:bg-primary/90 mr-2"
                  >
                    BET →
                  </Button>
                </div>

                {/* Actions Column */}
                <div className="col-span-1 flex items-center justify-center">
                  <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                    ⋮
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Portfolio Stats (kept from original) */}
        {portfolioStats && <PortfolioOverview stats={portfolioStats} />}
      </div>
    </div>
  );
}
