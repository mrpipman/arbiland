import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Target, 
  Brain, 
  Zap, 
  TrendingUp, 
  Shield, 
  Activity,
  Cpu,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  Play,
  Pause,
  Settings
} from 'lucide-react';

/**
 * Monopolization Command Center
 * 
 * Central control panel for market domination strategy featuring:
 * - AI Prediction Engine monitoring
 * - Automated Trading System status
 * - Real-time opportunity scanning
 * - Performance analytics
 * - Risk management controls
 */
export default function MonopolizationCenter() {
  const [systemStatus, setSystemStatus] = useState({
    aiEngine: { status: 'active', accuracy: 87.3, predictions: 1247 },
    trading: { status: 'active', executions: 892, successRate: 94.6 },
    scanner: { status: 'active', opportunities: 47, alerts: 12 },
    riskManager: { status: 'active', score: 85, alerts: 3 }
  });

  const [performanceMetrics, setPerformanceMetrics] = useState({
    totalProfit: 147823.45,
    monthlyReturn: 23.7,
    sharpeRatio: 2.84,
    maxDrawdown: 3.2,
    winRate: 87.6,
    avgHoldTime: 47 // minutes
  });

  const [activeStrategies, setActiveStrategies] = useState([
    {
      id: 'lightning-arb',
      name: 'Lightning Arbitrage',
      status: 'running',
      profit: 45720.30,
      trades: 234,
      successRate: 98.2,
      priority: 10
    },
    {
      id: 'value-hunter',
      name: 'Value Hunter',
      status: 'running',
      profit: 72891.15,
      trades: 167,
      successRate: 89.8,
      priority: 8
    },
    {
      id: 'scalping-master',
      name: 'Scalping Master',
      status: 'running',
      profit: 29212.00,
      trades: 491,
      successRate: 76.3,
      priority: 9
    }
  ]);

  const [realtimeOpportunities, setRealtimeOpportunities] = useState([
    {
      id: '1',
      type: 'arbitrage',
      sport: 'Football',
      match: 'Man City vs Liverpool',
      profit: 4.2,
      stake: 15000,
      expires: 127, // seconds
      confidence: 99.8
    },
    {
      id: '2',
      type: 'value_bet',
      sport: 'Tennis',
      match: 'Djokovic vs Nadal',
      profit: 8.7,
      stake: 8500,
      expires: 423,
      confidence: 87.3
    },
    {
      id: '3',
      type: 'scalping',
      sport: 'Basketball',
      match: 'Lakers vs Warriors',
      profit: 2.1,
      stake: 25000,
      expires: 45,
      confidence: 92.1
    }
  ]);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Update opportunity expiry times
      setRealtimeOpportunities(prev => 
        prev.map(opp => ({
          ...opp,
          expires: Math.max(0, opp.expires - 1)
        })).filter(opp => opp.expires > 0)
      );

      // Simulate new opportunities
      if (Math.random() > 0.95) {
        const newOpp = {
          id: Date.now().toString(),
          type: ['arbitrage', 'value_bet', 'scalping'][Math.floor(Math.random() * 3)],
          sport: ['Football', 'Tennis', 'Basketball'][Math.floor(Math.random() * 3)],
          match: 'Live Event',
          profit: parseFloat((Math.random() * 10 + 1).toFixed(1)),
          stake: Math.floor(Math.random() * 20000 + 5000),
          expires: Math.floor(Math.random() * 300 + 60),
          confidence: parseFloat((Math.random() * 20 + 75).toFixed(1))
        };
        
        setRealtimeOpportunities(prev => [newOpp, ...prev].slice(0, 5));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
      case 'running':
        return 'text-green-400';
      case 'warning':
        return 'text-yellow-400';
      case 'error':
        return 'text-red-400';
      default:
        return 'text-gray-400';
    }
  };

  const getOpportunityColor = (type: string) => {
    switch (type) {
      case 'arbitrage':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'value_bet':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'scalping':
        return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <div className="min-h-screen bg-[#0B193D] text-white p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              Monopolization Command Center
            </h1>
            <p className="text-gray-400 mt-2">
              Advanced AI-powered market domination platform
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
              <Activity className="w-4 h-4 mr-2" />
              All Systems Operational
            </Badge>
          </div>
        </div>

        {/* System Status Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-gray-800/40 border-gray-700 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">AI Prediction Engine</CardTitle>
              <Brain className={`w-4 h-4 ${getStatusColor(systemStatus.aiEngine.status)}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{systemStatus.aiEngine.accuracy}%</div>
              <p className="text-xs text-gray-400">
                {systemStatus.aiEngine.predictions} predictions today
              </p>
              <Progress value={systemStatus.aiEngine.accuracy} className="mt-2" />
            </CardContent>
          </Card>

          <Card className="bg-gray-800/40 border-gray-700 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Trading System</CardTitle>
              <Zap className={`w-4 h-4 ${getStatusColor(systemStatus.trading.status)}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{systemStatus.trading.successRate}%</div>
              <p className="text-xs text-gray-400">
                {systemStatus.trading.executions} executions today
              </p>
              <Progress value={systemStatus.trading.successRate} className="mt-2" />
            </CardContent>
          </Card>

          <Card className="bg-gray-800/40 border-gray-700 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Opportunity Scanner</CardTitle>
              <Target className={`w-4 h-4 ${getStatusColor(systemStatus.scanner.status)}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{systemStatus.scanner.opportunities}</div>
              <p className="text-xs text-gray-400">
                {systemStatus.scanner.alerts} critical alerts
              </p>
              <Progress value={systemStatus.scanner.opportunities * 2} className="mt-2" />
            </CardContent>
          </Card>

          <Card className="bg-gray-800/40 border-gray-700 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Risk Manager</CardTitle>
              <Shield className={`w-4 h-4 ${getStatusColor(systemStatus.riskManager.status)}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{systemStatus.riskManager.score}/100</div>
              <p className="text-xs text-gray-400">
                {systemStatus.riskManager.alerts} risk alerts
              </p>
              <Progress value={systemStatus.riskManager.score} className="mt-2" />
            </CardContent>
          </Card>
        </div>

        {/* Performance Metrics */}
        <Card className="bg-gray-800/40 border-gray-700 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-green-400" />
              Performance Analytics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">
                  €{performanceMetrics.totalProfit.toLocaleString()}
                </div>
                <div className="text-sm text-gray-400">Total Profit</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400">
                  {performanceMetrics.monthlyReturn}%
                </div>
                <div className="text-sm text-gray-400">Monthly Return</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">
                  {performanceMetrics.sharpeRatio}
                </div>
                <div className="text-sm text-gray-400">Sharpe Ratio</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">
                  {performanceMetrics.maxDrawdown}%
                </div>
                <div className="text-sm text-gray-400">Max Drawdown</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-cyan-400">
                  {performanceMetrics.winRate}%
                </div>
                <div className="text-sm text-gray-400">Win Rate</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-400">
                  {performanceMetrics.avgHoldTime}m
                </div>
                <div className="text-sm text-gray-400">Avg Hold Time</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="strategies" className="space-y-6">
          <TabsList className="bg-gray-800/60 border-gray-700">
            <TabsTrigger value="strategies" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
              Trading Strategies
            </TabsTrigger>
            <TabsTrigger value="opportunities" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
              Live Opportunities
            </TabsTrigger>
            <TabsTrigger value="control" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
              System Control
            </TabsTrigger>
          </TabsList>

          <TabsContent value="strategies" className="space-y-4">
            <Card className="bg-gray-800/40 border-gray-700 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center justify-between">
                  <span className="flex items-center">
                    <Cpu className="w-5 h-5 mr-2 text-green-400" />
                    Active Trading Strategies
                  </span>
                  <Button size="sm" className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                    <Settings className="w-4 h-4 mr-2" />
                    Configure
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activeStrategies.map((strategy) => (
                    <div
                      key={strategy.id}
                      className="flex items-center justify-between p-4 bg-gray-700/30 rounded-lg border border-gray-600"
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`w-3 h-3 rounded-full ${strategy.status === 'running' ? 'bg-green-400' : 'bg-gray-400'}`} />
                        <div>
                          <h3 className="font-semibold text-white">{strategy.name}</h3>
                          <p className="text-sm text-gray-400">
                            {strategy.trades} trades • {strategy.successRate}% success rate
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-green-400">
                          €{strategy.profit.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-400">
                          Priority: {strategy.priority}/10
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button size="sm" variant="outline" className="border-gray-600 text-gray-300">
                          {strategy.status === 'running' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="opportunities" className="space-y-4">
            <Card className="bg-gray-800/40 border-gray-700 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <AlertTriangle className="w-5 h-5 mr-2 text-yellow-400" />
                  Real-Time Opportunities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {realtimeOpportunities.map((opp) => (
                    <div
                      key={opp.id}
                      className="flex items-center justify-between p-4 bg-gray-700/30 rounded-lg border border-gray-600"
                    >
                      <div className="flex items-center space-x-4">
                        <Badge className={getOpportunityColor(opp.type)}>
                          {opp.type.replace('_', ' ').toUpperCase()}
                        </Badge>
                        <div>
                          <h3 className="font-semibold text-white">{opp.match}</h3>
                          <p className="text-sm text-gray-400">{opp.sport}</p>
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-green-400">
                          {opp.profit}%
                        </div>
                        <div className="text-sm text-gray-400">
                          €{opp.stake.toLocaleString()}
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm font-medium text-white">
                          {Math.floor(opp.expires / 60)}:{(opp.expires % 60).toString().padStart(2, '0')}
                        </div>
                        <div className="text-xs text-gray-400">
                          {opp.confidence}% confidence
                        </div>
                      </div>
                      <Button 
                        size="sm" 
                        className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90"
                        disabled={opp.expires < 30}
                      >
                        Execute
                      </Button>
                    </div>
                  ))}
                  {realtimeOpportunities.length === 0 && (
                    <div className="text-center py-8 text-gray-400">
                      <Target className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>Scanning for opportunities...</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="control" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-gray-800/40 border-gray-700 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Settings className="w-5 h-5 mr-2 text-blue-400" />
                    System Controls
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">AI Prediction Engine</span>
                    <Button size="sm" variant="outline" className="border-green-500 text-green-400">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Running
                    </Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Automated Trading</span>
                    <Button size="sm" variant="outline" className="border-green-500 text-green-400">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Active
                    </Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Opportunity Scanner</span>
                    <Button size="sm" variant="outline" className="border-green-500 text-green-400">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Scanning
                    </Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Risk Management</span>
                    <Button size="sm" variant="outline" className="border-green-500 text-green-400">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Monitoring
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800/40 border-gray-700 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <DollarSign className="w-5 h-5 mr-2 text-green-400" />
                    Risk Parameters
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Max Daily Risk</span>
                    <span className="text-white font-medium">€50,000</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Position Size Limit</span>
                    <span className="text-white font-medium">25%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Stop Loss Threshold</span>
                    <span className="text-white font-medium">5%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Correlation Limit</span>
                    <span className="text-white font-medium">0.7</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}