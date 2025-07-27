import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { isUnauthorizedError } from '@/lib/authUtils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { formatCurrency, formatPercentage, formatDate } from '@/utils/format';
import { useLocation } from 'wouter';
import { PortfolioIntelligence, StrategicInsights, QuickAccessDashboard } from '@/components/StrategicDashboard';

// Simple formatRelativeTime function
const formatRelativeTime = (timestamp: string) => {
  const now = new Date();
  const time = new Date(timestamp);
  const diffInSeconds = Math.floor((now.getTime() - time.getTime()) / 1000);

  if (diffInSeconds < 60) return `${diffInSeconds}s ago`;
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  return `${Math.floor(diffInSeconds / 86400)}d ago`;
};
import { QuickAnalytics } from '@/components/AnalyticsWidget';
import { useTranslation } from 'react-i18next';
import { 
  TrendingUp, 
  Search, 
  Bell, 
  Crown, 
  Calculator,
  Clock,
  ExternalLink,
  RefreshCw,
  Building,
  BarChart3,
  Globe,
  Settings,
  Power,
  LogOut
} from 'lucide-react';

// Sidebar Component removed - now using GlobalSidebar

// Header Component
function Header() {
  const { t, i18n } = useTranslation();
  const { user } = useAuth();

  const handleLanguageChange = (value: string) => {
    i18n.changeLanguage(value);
  };

  return (
    <header className="bg-[#0B193D] shadow-lg border-b border-white/10 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h2 className="text-2xl font-inter font-bold text-white">{t('dashboard')}</h2>
          <div className="flex items-center space-x-2 text-sm text-gray-300">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-[#00d4aa] rounded-full mr-2 animate-pulse"></div>
              Live Data
            </div>
            <span>•</span>
            <span>Updated 2s ago</span>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {/* Language Switcher */}
          <Select value={i18n.language} onValueChange={handleLanguageChange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="en">🇺🇸 English</SelectItem>
              <SelectItem value="es">🇪🇸 Español</SelectItem>
              <SelectItem value="fr">🇫🇷 Français</SelectItem>
              <SelectItem value="it">🇮🇹 Italiano</SelectItem>
              <SelectItem value="pt">🇧🇷 Portugês</SelectItem>
              <SelectItem value="zh">🇨🇳 中文</SelectItem>
              <SelectItem value="ar">🇸🇦 العربية</SelectItem>
            </SelectContent>
          </Select>

          {/* Notifications */}
          <Button variant="ghost" size="sm" className="relative">
            <Bell className="w-5 h-5" />
            <Badge className="absolute -top-1 -right-1 w-5 h-5 bg-error-500 text-white text-xs flex items-center justify-center">
              3
            </Badge>
          </Button>

          {/* Balance with Logout */}
          <div className="flex items-center gap-2">
            <div className="bg-oddsjam-accent/10 border border-oddsjam-accent/20 px-4 py-2 rounded-xl shadow-oddsjam">
              <div className="text-xs text-oddsjam-accent font-medium">{t('balance')}</div>
              <div className="text-lg font-mono font-bold text-oddsjam-accent">
                {formatCurrency(0)}
              </div>
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-white hover:text-red-400 hover:bg-red-600/20 p-2"
              onClick={() => window.location.href = '/api/logout'}
              title="Logout"
            >
              <Power className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}

// Metrics Cards Component
function MetricsCards() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { toast } = useToast();

  const { data: metrics, isLoading } = useQuery({
    queryKey: ['/api/dashboard/metrics']
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="animate-pulse bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="h-4 bg-white/20 rounded w-1/2 mb-2"></div>
              <div className="h-8 bg-white/20 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-white/20 rounded w-1/2"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const metricsData = [
    {
      title: 'Live Opportunities',
      value: '47',
      change: '+12%',
      trend: "up",
      icon: TrendingUp,
      color: "primary",
      badge: '+12%',
      badgeColor: 'green'
    },
    {
      title: 'Avg ROI',
      value: '2.8%',
      change: '+0.3%',
      trend: "up",
      icon: BarChart3,
      color: "success",
      badge: '+0.3%',
      badgeColor: 'green'
    },
    {
      title: 'Today Profit',
      value: '€1,247',
      change: '+€89',
      trend: "up",
      icon: TrendingUp,
      color: "success",
      badge: '+€89',
      badgeColor: 'green'
    },
    {
      title: 'Active Books',
      value: '23',
      change: '+2',
      trend: "up",
      icon: Building,
      color: "warning",
      badge: '+2',
      badgeColor: 'orange'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metricsData.map((metric, index) => {
        const IconComponent = metric.icon;
        return (
          <Card key={index} className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm hover:bg-white/10 transition-colors">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${
                  metric.color === 'primary' ? 'bg-primary/10' :
                  metric.color === 'success' ? 'bg-green-400/10' :
                  metric.color === 'warning' ? 'bg-yellow-400/10' :
                  'bg-gray-400/10'
                } rounded-xl flex items-center justify-center border border-white/10`}>
                  <IconComponent className={`w-6 h-6 ${
                    metric.color === 'primary' ? 'text-primary' :
                    metric.color === 'success' ? 'text-green-400' :
                    metric.color === 'warning' ? 'text-yellow-400' :
                    'text-gray-400'
                  }`} />
                </div>
                <Badge className={`${
                  metric.badgeColor === 'green' ? 'bg-green-500' :
                  metric.badgeColor === 'orange' ? 'bg-orange-500' :
                  'bg-gray-500'
                } text-white text-xs px-2 py-1 border border-white/20`}>
                  {metric.badge}
                </Badge>
              </div>
              <div className="space-y-1">
                <p className="text-gray-300 text-sm font-medium">{metric.title}</p>
                <p className="text-2xl font-bold text-white font-mono">
                  {metric.value}
                </p>
                <p className={`text-sm ${metric.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                  {metric.change} from yesterday
                </p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

// Statistics Chart Component
function StatisticsChart() {
  const { t } = useTranslation();
  const [liveStats, setLiveStats] = useState<any>(null);
  const [prematchStats, setPrematchStats] = useState<any>(null);

  // Fetch live stats every 5 seconds
  useQuery({
    queryKey: ['/api/stats/live'],
    refetchInterval: 5000
  });

  // Fetch pre-match stats every 30 seconds
  useQuery({
    queryKey: ['/api/stats/prematch'],
    refetchInterval: 30000
  });

  return (
    <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
      <CardHeader className="border-b border-white/10">
        <div className="flex items-center justify-between">
          <CardTitle className="text-white font-semibold">Live vs Pre-match Performance</CardTitle>
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-primary rounded-full mr-2"></div>
              <span className="text-gray-300">Live</span>
              <span className="text-xs text-gray-400 ml-2">
                {liveStats?.lastUpdate ? formatRelativeTime(liveStats.lastUpdate) : 'Loading...'}
              </span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-400 rounded-full mr-2"></div>
              <span className="text-gray-300">Pre-match</span>
              <span className="text-xs text-gray-400 ml-2">
                {prematchStats?.lastUpdate ? formatRelativeTime(prematchStats.lastUpdate) : 'Loading...'}
              </span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Chart Placeholder - In real implementation, use Chart.js */}
        <div className="h-64 bg-gradient-to-br from-oddsjam-accent/10 to-oddsjam-success/10 rounded-xl flex items-center justify-center relative overflow-hidden shadow-oddsjam">
          <div className="absolute inset-0 opacity-20">
            <svg className="w-full h-full" viewBox="0 0 400 200">
              <path d="M0,150 Q100,120 200,100 T400,80" stroke="rgb(16, 185, 129)" strokeWidth="3" fill="none"/>
              <path d="M0,160 Q100,140 200,130 T400,110" stroke="rgb(245, 158, 11)" strokeWidth="3" fill="none"/>
            </svg>
          </div>
          <div className="text-center">
            <BarChart3 className="w-12 h-12 text-oddsjam-text-muted mb-3 mx-auto" />
            <p className="text-oddsjam-text-primary font-medium">Real-time performance data</p>
            <p className="text-sm text-oddsjam-text-secondary">Chart updates every 5 seconds</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="text-center">
            <p className="text-2xl font-bold text-oddsjam-accent font-mono">
              {formatCurrency(liveStats?.total_profit || 0)}
            </p>
            <p className="text-sm text-oddsjam-text-secondary">Live Profit (24h)</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-oddsjam-warning font-mono">
              {formatCurrency(prematchStats?.total_profit || 0)}
            </p>
            <p className="text-sm text-oddsjam-text-secondary">Pre-match Profit (24h)</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Quick Actions Component
function QuickActions() {
  const { t } = useTranslation();
  const [bankroll, setBankroll] = useState('1000');
  const [market, setMarket] = useState('match_winner');

  const handleCalculate = () => {
    // This would normally call the Dutch matcher API
    console.log('Calculating stakes for:', { bankroll, market });
  };

  return (
    <div className="space-y-6">
      {/* Premium Feature Card */}
      <Card className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-black shadow-lg border border-white/20 rounded-xl backdrop-blur-sm">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold mb-2">{t('premiumFeatures') || 'Premium Features'}</h4>
              <p className="text-sm text-black/70 mb-4">
                Unlock ML predictions & advanced tools
              </p>
              <Button 
                className="bg-white text-yellow-600 hover:bg-gray-50 border border-white/30 shadow-sm"
                onClick={() => window.location.href = '/upgrade'}
              >
                {t('upgradeNow') || 'Upgrade Now'}
              </Button>
            </div>
            <Crown className="w-12 h-12 text-black/60" />
          </div>
        </CardContent>
      </Card>

      {/* Quick Dutch Matcher */}
      <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
        <CardHeader className="border-b border-white/10">
          <CardTitle className="flex items-center text-white font-semibold">
            <Calculator className="w-5 h-5 mr-3 text-primary" />
            Quick Dutch Matcher
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Bankroll
            </label>
            <Input
              type="number"
              value={bankroll}
              onChange={(e) => setBankroll(e.target.value)}
              placeholder="1000"
              className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 backdrop-blur-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Market
            </label>
            <Select value={market} onValueChange={setMarket}>
              <SelectTrigger className="bg-white/10 border-white/20 text-white backdrop-blur-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="match_winner">Match Winner</SelectItem>
                <SelectItem value="over_under">Over/Under 2.5</SelectItem>
                <SelectItem value="both_teams_score">Both Teams to Score</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button 
            className="bg-white text-black hover:bg-gray-100 w-full border-2 border-white font-semibold" 
            onClick={handleCalculate}
          >
            Calculator
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

// Live Arbitrage Opportunities Component (New OddsJam Style)
function LiveArbitrageOpportunities() {
  const [totalStake, setTotalStake] = useState(100);
  const [expandedOpp, setExpandedOpp] = useState<string | null>(null);

  // Calculate optimal stakes for arbitrage
  const calculateStakes = (odds: string[], totalAmount: number) => {
    const decimalOdds = odds.map(odd => {
      const num = parseFloat(odd.replace('+', ''));
      return num > 0 ? (num / 100) + 1 : (100 / Math.abs(num)) + 1;
    });

    const totalInverseOdds = decimalOdds.reduce((sum, odd) => sum + (1 / odd), 0);

    return decimalOdds.map(odd => {
      const stake = totalAmount / (odd * totalInverseOdds);
      return Math.round(stake * 100) / 100;
    });
  };

  // Sample data with enhanced information
  const sampleOpportunities = [
    {
      id: '1',
      percent: '2.8%',
      event: 'Chicago Cubs vs New York Mets',
      market: 'Run Line',
      books: ['PrizePicks', 'BetMGM'],
      odds: ['+122', '-119'],
      profit: '$1.03',
      selections: ['Cubs +1.5', 'Mets -1.5']
    },
    {
      id: '2',
      percent: '2.1%',
      event: 'Philadelphia Phillies vs Los Angeles Angels', 
      market: '1st Inning Total',
      books: ['FanDuel', 'DraftKings'],
      odds: ['+100', '-118'],
      profit: '$0.58',
      selections: ['Over 0.5', 'Under 0.5']
    }
  ];

  return (
    <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
      <CardHeader className="border-b border-white/10">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center text-white text-xl font-semibold">
            <Search className="w-5 h-5 mr-3 text-primary" />
            Arbitrage Opportunities
          </CardTitle>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-300">Total Stake:</span>
              <input
                type="number"
                value={totalStake}
                onChange={(e) => setTotalStake(Number(e.target.value))}
                className="w-20 px-2 py-1 bg-white/10 border border-white/20 rounded text-white text-sm backdrop-blur-sm"
                min="10"
                max="10000"
              />
              <span className="text-sm text-gray-300">€</span>
            </div>
            <Select defaultValue="all_sports">
              <SelectTrigger className="w-32 bg-white/10 border-white/20 text-white backdrop-blur-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all_sports">All Sports</SelectItem>
                <SelectItem value="football">Football</SelectItem>
                <SelectItem value="tennis">Tennis</SelectItem>
                <SelectItem value="basketball">Basketball</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="1">
              <SelectTrigger className="w-32 bg-white/10 border-white/20 text-white backdrop-blur-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">Min 1%</SelectItem>
                <SelectItem value="2">Min 2%</SelectItem>
                <SelectItem value="3">Min 3%</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              <span>Auto-refresh: 5s</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {sampleOpportunities.length > 0 ? (
          <div className="space-y-0">
            {sampleOpportunities.map((opp, index) => {
              const stakes = calculateStakes(opp.odds, totalStake);
              const isExpanded = expandedOpp === opp.id;
              const expectedProfit = parseFloat(opp.percent.replace('%', '')) * totalStake / 100;

              return (
                <div key={opp.id} className="border-b border-gray-600 last:border-b-0">
                  <div className="flex items-center justify-between p-4 hover:bg-gray-700/30 transition-colors">
                    {/* Percentage Badge */}
                    <div className="flex items-center gap-4">
                      <div className="px-3 py-1 bg-green-900/30 text-green-400 border border-green-700 rounded font-bold text-sm">
                        {opp.percent}
                      </div>
                      <div>
                        <p className="font-semibold text-white">{opp.event}</p>
                        <p className="text-sm text-gray-400">{opp.market}</p>
                      </div>
                    </div>

                    {/* Bookmakers and Odds */}
                    <div className="flex items-center gap-4">
                      <div className="flex gap-2">
                        {opp.books.map((book, i) => (
                          <div key={i} className="flex items-center gap-1">
                            <span className="bg-blue-600 text-white px-2 py-1 rounded text-xs font-medium">
                              {book}
                            </span>
                            <span className="text-white font-mono text-sm">{opp.odds[i]}</span>
                          </div>
                        ))}
                      </div>
                      <div className="text-right">
                        <p className="text-white font-bold">+€{expectedProfit.toFixed(2)}</p>
                        <div className="flex gap-2 mt-1">
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="text-gray-300 border-gray-600 hover:bg-gray-700"
                            onClick={() => setExpandedOpp(isExpanded ? null : opp.id)}
                          >
                            Calculator
                          </Button>
                          <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                            BET
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Expanded Stake Calculator */}
                  {isExpanded && (
                    <div className="bg-gray-800/50 p-4 border-t border-gray-600">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-3">
                          <h4 className="text-white font-medium flex items-center">
                            <Calculator className="w-4 h-4 mr-2 text-primary" />
                            Stake Calculator
                          </h4>
                          <div className="space-y-2">
                            {opp.books.map((book, i) => (
                              <div key={i} className="flex items-center justify-between bg-gray-700 p-3 rounded">
                                <div>
                                  <span className="text-white font-medium">{book}</span>
                                  <p className="text-sm text-gray-400">{opp.selections[i]}</p>
                                </div>
                                <div className="text-right">
                                  <p className="text-white font-mono text-lg">€{stakes[i]}</p>
                                  <p className="text-xs text-gray-400">{opp.odds[i]}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="space-y-3">
                          <h4 className="text-white font-medium">Profit Summary</h4>
                          <div className="bg-green-900/20 border border-green-700 p-3 rounded">
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-gray-400">Total Stake:</span>
                              <span className="text-white font-mono">€{totalStake}</span>
                            </div>
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-gray-400">Expected Profit:</span>
                              <span className="text-green-400 font-mono">€{expectedProfit.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between items-center text-lg font-bold border-t border-green-700 pt-2">
                              <span className="text-white">Total Return:</span>
                              <span className="text-green-400 font-mono">€{(totalStake + expectedProfit).toFixed(2)}</span>
                            </div>
                          </div>
                          <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                            Place All Bets
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <Search className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-400">No arbitrage opportunities found</p>
            <p className="text-sm text-gray-500">Check back in a few seconds</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Opportunities Table Component
function OpportunitiesTable() {
  const { t } = useTranslation();

  const { data: opportunities, isLoading } = useQuery({
    queryKey: ['/api/opportunities'],
    refetchInterval: 5000, // Refresh every 5 seconds
  });

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Search className="w-5 h-5 mr-2 text-warning-500" />
            Live Arbitrage Opportunities
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-12 bg-gray-200 rounded"></div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="oddsjam-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center text-oddsjam-text-primary">
            <Search className="w-5 h-5 mr-2 text-oddsjam-accent" />
            Live Arbitrage Opportunities
          </CardTitle>
          <div className="flex items-center space-x-3">
            <Select defaultValue="all_sports">
              <SelectTrigger className="w-32 oddsjam-input">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all_sports">All Sports</SelectItem>
                <SelectItem value="football">Football</SelectItem>
                <SelectItem value="tennis">Tennis</SelectItem>
                <SelectItem value="basketball">Basketball</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="1">
              <SelectTrigger className="w-32 oddsjam-input">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">Min 1% Profit</SelectItem>
                <SelectItem value="2">Min 2% Profit</SelectItem>
                <SelectItem value="3">Min 3% Profit</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex items-center space-x-2 text-sm text-oddsjam-text-muted">
              <div className="w-2 h-2 bg-oddsjam-success rounded-full animate-pulse"></div>
              <span>Auto-refresh: 5s</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {(opportunities as any)?.opportunities?.length > 0 ? (
          <div className="space-y-4">
            {(opportunities as any).opportunities.slice(0, 5).map((opp: any, index: number) => (
              <div key={index} className="flex items-center justify-between p-4 border border-oddsjam-surface rounded-xl hover:bg-oddsjam-surface/50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-oddsjam-accent/10 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-4 h-4 text-oddsjam-accent" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">
                      {opp.home_team} vs {opp.away_team}
                    </div>
                    <div className="text-sm text-gray-500">{opp.league}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Badge className="bg-success-100 text-success-800">
                    +{formatPercentage(parseFloat(opp.profit || '0'))}
                  </Badge>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="w-4 h-4 mr-1" />
                    {formatRelativeTime(opp.expires_at)}
                  </div>
                  <Button size="sm">
                    Quick Bet
                  </Button>
                  <Button variant="ghost" size="sm">
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Search className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500">No arbitrage opportunities found</p>
            <p className="text-sm text-gray-400">Check back in a few seconds</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

import { BettingTypeTabs } from '@/components/BettingTypeTabs';

// Main Dashboard Component
export default function Dashboard() {
  const { isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();
  const [isConnected, setIsConnected] = useState(false);
  const [realtimeData, setRealtimeData] = useState<any[]>([]);
  const { queryClient } = useQuery();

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
          console.log('[Dashboard] Connected to WebSocket');

          // Send subscription message
          ws?.send(JSON.stringify({
            type: 'subscribe',
            channel: 'dashboard'
          }));
        };

        ws.onmessage = (event) => {
          try {
            const message = JSON.parse(event.data);

            switch (message.type) {
              case 'connected':
                console.log('[Dashboard] WebSocketconnected:', message.message);
                break;
              case 'heartbeat':
                console.log('[Dashboard] Heartbeat received, clients:', message.clients);
                break;
              case 'odds_update':
                setRealtimeData(prev => [...prev.slice(-20), message.data]);
                break;
              case 'surebet_found':
                queryClient.invalidateQueries({ queryKey: ['/api/surebets'] });
                toast({
                  title: "New SureBet Found!",
                  description: `${message.data?.sureBet?.eventName || 'Unknown event'}: ${message.data?.profitMargin || '0'}% profit`,
                });
                break;
              default:
                console.log('[Dashboard] Unknown message type:', message.type);
            }
          } catch (error) {
            console.error('[Dashboard] WebSocket message error:', error);
          }
        };

        ws.onclose = (event) => {
          setIsConnected(false);
          console.log(`[Dashboard] WebSocket closed: ${event.code} - ${event.reason}`);

          // Attempt to reconnect after 3 seconds
          reconnectTimeout = setTimeout(() => {
            console.log('[Dashboard] Attempting to reconnect...');
            connect();
          }, 3000);
        };

        ws.onerror = (error) => {
          console.error('[Dashboard] WebSocket error:', error);
          setIsConnected(false);
        };

      } catch (error) {
        console.error('[Dashboard] Error creating WebSocket:', error);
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

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0B193D] flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4 text-white" />
          <p className="text-white">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Page Header Card */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white">Strategic Command Center</h1>
                <p className="text-gray-300 text-sm mt-1">Executive overview • Portfolio analytics • Strategic planning</p>
              </div>
              <div className="flex items-center gap-3">
                <Button className="bg-gray-700 text-white border border-white/20 hover:bg-gray-600">
                  <Search className="w-4 h-4 mr-2" />
                  Filters
                </Button>
                <Button className="bg-primary text-white border border-primary hover:bg-primary/90">
                  Play
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

          {/* Metrics Cards */}
          <MetricsCards />

          {/* Betting Type Tabs Card */}
          <BettingTypeTabs currentPage="prematch" />

          {/* Arbitrage Opportunities - subito dopo i tab */}
          <LiveArbitrageOpportunities />

          {/* Strategic Portfolio Overview */}
          <PortfolioIntelligence />

          {/* Strategic Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <StrategicInsights />
            <div className="space-y-6">
              <QuickAccessDashboard />
              <StatisticsChart />
            </div>
          </div>
        </div>
    </div>
  );
}