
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
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Trading Dashboard</h1>
          <p className="text-gray-600">Professional arbitrage trading interface</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-success-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-600">Live Market Data</span>
        </div>
      </div>

      {portfolioStats && <PortfolioOverview stats={portfolioStats} />}

      <Tabs value={selectedFilter} onValueChange={setSelectedFilter}>
        <TabsList>
          <TabsTrigger value="all">All Opportunities</TabsTrigger>
          <TabsTrigger value="high-confidence">High Confidence</TabsTrigger>
          <TabsTrigger value="quick-profit">Quick Profit</TabsTrigger>
          <TabsTrigger value="low-risk">Low Risk</TabsTrigger>
        </TabsList>

        <TabsContent value={selectedFilter} className="mt-6">
          {opportunities.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <AlertTriangle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No opportunities available
                </h3>
                <p className="text-gray-600">
                  Check back in a few moments for new arbitrage opportunities.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {opportunities.map((opportunity) => (
                <OpportunityCard
                  key={opportunity.id}
                  opportunity={opportunity}
                />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
