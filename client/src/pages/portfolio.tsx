import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { usePortfolio } from '@/hooks/usePortfolio';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  PieChart, 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Target, 
  Shield, 
  AlertTriangle,
  BarChart3,
  Settings,
  RefreshCw,
  Plus,
  Activity
} from 'lucide-react';

interface PortfolioData {
  totalBalance: number;
  availableBalance: number;
  allocatedBalance: number;
  todayPnL: number;
  todayPnLPercentage: number;
  riskScore: number;
  sharpeRatio: number;
  winRate: number;
  positions: number;
}

interface AllocationData {
  category: string;
  allocated: number;
  target: number;
  performance: number;
  color: string;
}

export default function Portfolio() {
  const { t } = useTranslation();
  const {
    dashboard,
    positions,
    metrics,
    isLoading,
    rebalance,
    isRebalancing
  } = usePortfolio();

  // Fallback data if API is not available
  const portfolioData = dashboard?.portfolio || {
    totalBalance: 25840.50,
    availableBalance: 8420.15,
    allocatedBalance: 17420.35,
    todayPnL: 1240.85,
    todayPnLPercentage: 5.2,
    riskScore: 68,
    activePositions: 23
  };

  const allocations = dashboard?.allocations || [
    { category: 'Arbitrage', allocated: 45, target: 50, performance: 8.2, color: '#00d4aa' },
    { category: 'Value Bets', allocated: 30, target: 25, performance: 12.1, color: '#3b82f6' },
    { category: 'Trading', allocated: 15, target: 15, performance: -2.3, color: '#f59e0b' },
    { category: 'Long Term', allocated: 10, target: 10, performance: 6.8, color: '#8b5cf6' }
  ];

  const portfolioMetrics = dashboard?.metrics || {
    sharpeRatio: 1.45,
    winRate: 84.2
  };

  const riskLevel = portfolioData.riskScore < 30 ? 'Low' : portfolioData.riskScore < 70 ? 'Medium' : 'High';
  const riskColor = portfolioData.riskScore < 30 ? 'text-green-400' : portfolioData.riskScore < 70 ? 'text-yellow-400' : 'text-red-400';

  const handleRebalance = () => {
    rebalance();
  };

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Page Header Card */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white">Portfolio Management</h1>
                <p className="text-gray-300 text-sm mt-1">Strategic asset allocation and risk management</p>
              </div>
              <div className="flex space-x-3">
                <Button 
                  variant="outline" 
                  className="border-white/20 text-white hover:bg-white/10"
                  onClick={handleRebalance}
                  disabled={isRebalancing}
                >
                  <RefreshCw className={`w-4 h-4 mr-2 ${isRebalancing ? 'animate-spin' : ''}`} />
                  {isRebalancing ? 'Rebalancing...' : 'Rebalance'}
                </Button>
                <Button className="bg-[#00d4aa] hover:bg-[#00d4aa]/80 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  New Portfolio
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Total Balance</p>
                  <p className="text-2xl font-bold text-white">
                    €{portfolioData.totalBalance.toLocaleString()}
                  </p>
                  <div className="flex items-center mt-2">
                    {portfolioData.todayPnLPercentage >= 0 ? (
                      <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-400 mr-1" />
                    )}
                    <span className={portfolioData.todayPnLPercentage >= 0 ? 'text-green-400' : 'text-red-400'}>
                      {portfolioData.todayPnLPercentage > 0 ? '+' : ''}{portfolioData.todayPnLPercentage}%
                    </span>
                  </div>
                </div>
                <DollarSign className="w-8 h-8 text-[#00d4aa]" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Available Cash</p>
                  <p className="text-2xl font-bold text-white">
                    €{portfolioData.availableBalance.toLocaleString()}
                  </p>
                  <p className="text-gray-400 text-sm mt-2">
                    {((portfolioData.availableBalance / portfolioData.totalBalance) * 100).toFixed(1)}% of total
                  </p>
                </div>
                <Target className="w-8 h-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Risk Score</p>
                  <p className="text-2xl font-bold text-white">{portfolioData.riskScore}</p>
                  <Badge variant="secondary" className={`mt-2 ${riskColor} bg-transparent border-current`}>
                    {riskLevel} Risk
                  </Badge>
                </div>
                <Shield className="w-8 h-8 text-yellow-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Win Rate</p>
                  <p className="text-2xl font-bold text-white">{portfolioData.winRate}%</p>
                  <p className="text-gray-400 text-sm mt-2">
                    {portfolioData.positions} active positions
                  </p>
                </div>
                <Activity className="w-8 h-8 text-green-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="bg-white/5 border-white/10 w-full justify-between grid grid-cols-4">
            <TabsTrigger value="overview" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Overview
            </TabsTrigger>
            <TabsTrigger value="allocation" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Asset Allocation
            </TabsTrigger>
            <TabsTrigger value="risk" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Risk Analysis
            </TabsTrigger>
            <TabsTrigger value="performance" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Performance
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Allocation Chart */}
              <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
                <CardHeader className="p-8">
                  <CardTitle className="text-white flex items-center text-xl">
                    <PieChart className="w-6 h-6 mr-3" />
                    Current Allocation
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-8 pb-8">
                  <div className="space-y-4">
                    {allocations.map((allocation) => (
                      <div key={allocation.category} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-white">{allocation.category}</span>
                          <div className="flex items-center space-x-2">
                            <span className="text-gray-400">{allocation.allocated}%</span>
                            <span className={allocation.performance >= 0 ? 'text-green-400' : 'text-red-400'}>
                              {allocation.performance > 0 ? '+' : ''}{allocation.performance}%
                            </span>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Progress 
                            value={allocation.allocated} 
                            className="flex-1 h-2"
                            style={{ '--progress-foreground': allocation.color } as any}
                          />
                          <Progress 
                            value={allocation.target} 
                            className="w-12 h-2 opacity-50"
                            style={{ '--progress-foreground': allocation.color } as any}
                          />
                        </div>
                        <div className="flex justify-between text-xs text-gray-400">
                          <span>Current: {allocation.allocated}%</span>
                          <span>Target: {allocation.target}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Portfolio Metrics */}
              <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
                <CardHeader className="p-8">
                  <CardTitle className="text-white flex items-center text-xl">
                    <BarChart3 className="w-6 h-6 mr-3" />
                    Key Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-8 pb-8">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center p-6 bg-white/5 rounded-lg">
                      <p className="text-3xl font-bold text-white mb-2">{portfolioMetrics.sharpeRatio}</p>
                      <p className="text-gray-400 text-base">Sharpe Ratio</p>
                    </div>
                    <div className="text-center p-6 bg-white/5 rounded-lg">
                      <p className="text-3xl font-bold text-green-400 mb-2">
                        +€{portfolioData.todayPnL.toLocaleString()}
                      </p>
                      <p className="text-gray-400 text-base">Today's P&L</p>
                    </div>
                    <div className="text-center p-6 bg-white/5 rounded-lg">
                      <p className="text-3xl font-bold text-white mb-2">{portfolioMetrics.winRate}%</p>
                      <p className="text-gray-400 text-base">Win Rate</p>
                    </div>
                    <div className="text-center p-6 bg-white/5 rounded-lg">
                      <p className="text-3xl font-bold text-white mb-2">{portfolioData.activePositions}</p>
                      <p className="text-gray-400 text-base">Active Positions</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="allocation" className="space-y-6">
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Asset Allocation Management</CardTitle>
                <p className="text-gray-400">Manage your portfolio allocation across different betting strategies</p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-white">Current vs Target Allocation</h3>
                    {allocations.map((allocation) => {
                      const drift = allocation.allocated - allocation.target;
                      const driftAbs = Math.abs(drift);
                      return (
                        <div key={allocation.category} className="p-4 bg-white/5 rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-white font-medium">{allocation.category}</span>
                            <Badge 
                              variant={driftAbs > 5 ? "destructive" : driftAbs > 2 ? "secondary" : "default"}
                              className="bg-transparent border-current"
                            >
                              {drift > 0 ? '+' : ''}{drift.toFixed(1)}%
                            </Badge>
                          </div>
                          <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-400">Current: {allocation.allocated}%</span>
                              <span className="text-gray-400">Target: {allocation.target}%</span>
                            </div>
                            <Progress value={allocation.allocated} className="h-2" />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-white">Rebalancing Recommendations</h3>
                    <div className="space-y-3">
                      <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                        <div className="flex items-start space-x-3">
                          <AlertTriangle className="w-5 h-5 text-amber-400 mt-0.5" />
                          <div>
                            <p className="text-white font-medium">Arbitrage Underweight</p>
                            <p className="text-gray-400 text-sm">Reduce Value Bets by 5% and increase Arbitrage allocation</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                        <div className="flex items-start space-x-3">
                          <TrendingUp className="w-5 h-5 text-blue-400 mt-0.5" />
                          <div>
                            <p className="text-white font-medium">Optimal Allocation</p>
                            <p className="text-gray-400 text-sm">Trading and Long Term positions are within target range</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <Button className="w-full bg-[#00d4aa] hover:bg-[#00d4aa]/80">
                      Execute Auto-Rebalance
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="risk" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">Risk Assessment</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-white">Overall Risk Score</span>
                        <span className={`font-bold ${riskColor}`}>{portfolioData.riskScore}/100</span>
                      </div>
                      <Progress value={portfolioData.riskScore} className="h-3" />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 bg-white/5 rounded-lg">
                        <p className="text-xl font-bold text-white">2.3%</p>
                        <p className="text-gray-400 text-xs">VaR (95%)</p>
                      </div>
                      <div className="text-center p-3 bg-white/5 rounded-lg">
                        <p className="text-xl font-bold text-white">4.8%</p>
                        <p className="text-gray-400 text-xs">Max Drawdown</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">Concentration Risk</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <p className="text-gray-400 text-sm mb-2">By Bookmaker</p>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-white">Bet365</span>
                          <span className="text-gray-400">28%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white">Pinnacle</span>
                          <span className="text-gray-400">22%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white">Others</span>
                          <span className="text-gray-400">50%</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-gray-400 text-sm mb-2">By Sport</p>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-white">Football</span>
                          <span className="text-gray-400">45%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white">Tennis</span>
                          <span className="text-gray-400">25%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white">Basketball</span>
                          <span className="text-gray-400">30%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Performance Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-green-400">+18.2%</p>
                    <p className="text-gray-400">30-Day Return</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-white">1.45</p>
                    <p className="text-gray-400">Sharpe Ratio</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-white">84.2%</p>
                    <p className="text-gray-400">Win Rate</p>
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