import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Zap, 
  Settings, 
  Activity,
  Clock,
  Target,
  BarChart3,
  AlertTriangle,
  CheckCircle,
  Play,
  Pause,
  RefreshCw
} from 'lucide-react';

// Inline format functions
const formatCurrency = (amount: number) => `€${amount.toLocaleString()}`;
const formatPercentage = (decimal: number) => `${(decimal * 100).toFixed(1)}%`;

interface BetExecution {
  id: string;
  timestamp: string;
  sport: string;
  event: string;
  selection: string;
  bookmaker: string;
  odds: number;
  stake: number;
  status: 'pending' | 'placed' | 'confirmed' | 'failed';
  executionTime: number;
  profit?: number;
}

interface ExecutorStats {
  totalExecuted: number;
  successRate: number;
  avgExecutionTime: number;
  totalStaked: number;
  totalProfit: number;
  activeExecutions: number;
  dailyLimit: number;
  usedLimit: number;
}

export default function BetExecutor() {
  const [isAutoMode, setIsAutoMode] = useState(true);
  const [executionSpeed, setExecutionSpeed] = useState('medium');
  const [riskLevel, setRiskLevel] = useState('medium');
  const [maxStake, setMaxStake] = useState(500);

  // Fetch executor stats
  const { data: executorStats, isLoading } = useQuery({
    queryKey: ['/api/bet-executor/stats'],
    refetchInterval: 5000, // 5 second refresh
  });

  // Enhanced mock executor data
  const mockStats: ExecutorStats = {
    totalExecuted: 1247,
    successRate: 94.7,
    avgExecutionTime: 2.3,
    totalStaked: 387500,
    totalProfit: 18750,
    activeExecutions: 3,
    dailyLimit: 50,
    usedLimit: 23
  };

  const mockExecutions: BetExecution[] = [
    {
      id: '1',
      timestamp: '2024-07-28 08:15:32',
      sport: 'Football',
      event: 'Arsenal vs Chelsea',
      selection: 'Arsenal Win',
      bookmaker: 'Bet365',
      odds: 2.15,
      stake: 400,
      status: 'confirmed',
      executionTime: 1.8,
      profit: 460
    },
    {
      id: '2',
      timestamp: '2024-07-28 08:12:15',
      sport: 'Tennis',
      event: 'Djokovic vs Nadal',
      selection: 'Djokovic Win',
      bookmaker: 'Pinnacle',
      odds: 1.87,
      stake: 350,
      status: 'confirmed',
      executionTime: 2.1,
      profit: 304.50
    },
    {
      id: '3',
      timestamp: '2024-07-28 08:10:45',
      sport: 'Basketball',
      event: 'Lakers vs Warriors',
      selection: 'Over 215.5',
      bookmaker: 'William Hill',
      odds: 1.95,
      stake: 300,
      status: 'placed',
      executionTime: 2.5
    },
    {
      id: '4',
      timestamp: '2024-07-28 08:08:20',
      sport: 'Ice Hockey',
      event: 'Rangers vs Bruins',
      selection: 'Rangers Win',
      bookmaker: 'Unibet',
      odds: 2.45,
      stake: 250,
      status: 'failed',
      executionTime: 4.2
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'text-green-400 border-green-400';
      case 'placed': return 'text-blue-400 border-blue-400';
      case 'pending': return 'text-yellow-400 border-yellow-400';
      case 'failed': return 'text-red-400 border-red-400';
      default: return 'text-gray-400 border-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed': return <CheckCircle className="w-4 h-4" />;
      case 'placed': return <Clock className="w-4 h-4" />;
      case 'pending': return <RefreshCw className="w-4 h-4 animate-spin" />;
      case 'failed': return <AlertTriangle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const getSpeedDescription = (speed: string) => {
    switch (speed) {
      case 'slow': return 'Conservative execution with extra validation';
      case 'medium': return 'Balanced speed and reliability';
      case 'fast': return 'Rapid execution for time-sensitive opportunities';
      default: return 'Optimized execution speed';
    }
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
                  <CardTitle className="text-2xl font-bold text-white">Bet Executor</CardTitle>
                  <p className="text-gray-300">Automated bet placement • Multi-bookmaker execution • Risk management</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Badge variant="outline" className={`${isAutoMode ? 'border-green-400 text-green-400' : 'border-gray-400 text-gray-400'}`}>
                  <div className={`w-2 h-2 rounded-full mr-2 ${isAutoMode ? 'bg-green-400 animate-pulse' : 'bg-gray-400'}`}></div>
                  {isAutoMode ? 'AUTO MODE' : 'MANUAL MODE'}
                </Badge>
                <Button 
                  variant={isAutoMode ? "outline" : "default"} 
                  onClick={() => setIsAutoMode(!isAutoMode)}
                  className={isAutoMode ? "border-white/20 text-white hover:bg-white/10" : "bg-[#00d4aa] hover:bg-[#00c199] text-white"}
                >
                  {isAutoMode ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                  {isAutoMode ? 'Pause' : 'Start'} Auto
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Executor Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Success Rate</p>
                  <p className="text-2xl font-bold text-green-400">{formatPercentage(mockStats.successRate / 100)}</p>
                  <p className="text-green-400 text-sm">{mockStats.totalExecuted} executions</p>
                </div>
                <Target className="w-8 h-8 text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Avg Execution Time</p>
                  <p className="text-2xl font-bold text-blue-400">{mockStats.avgExecutionTime}s</p>
                  <p className="text-blue-400 text-sm">Ultra-fast execution</p>
                </div>
                <Clock className="w-8 h-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Total Profit</p>
                  <p className="text-2xl font-bold text-yellow-400">{formatCurrency(mockStats.totalProfit)}</p>
                  <p className="text-yellow-400 text-sm">ROI: {formatPercentage(mockStats.totalProfit / mockStats.totalStaked)}</p>
                </div>
                <BarChart3 className="w-8 h-8 text-yellow-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Daily Limit</p>
                  <p className="text-2xl font-bold text-purple-400">{mockStats.usedLimit}/{mockStats.dailyLimit}</p>
                  <p className="text-purple-400 text-sm">{mockStats.activeExecutions} active</p>
                </div>
                <Activity className="w-8 h-8 text-purple-400" />
              </div>
              <Progress 
                value={(mockStats.usedLimit / mockStats.dailyLimit) * 100} 
                className="mt-3"
              />
            </CardContent>
          </Card>
        </div>

        {/* Main Tabs */}
        <Tabs defaultValue="executions" className="space-y-6">
          <TabsList className="bg-white/5 border border-white/10">
            <TabsTrigger value="executions" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Recent Executions
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Settings
            </TabsTrigger>
            <TabsTrigger value="bookmakers" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Bookmaker Status
            </TabsTrigger>
          </TabsList>

          <TabsContent value="executions" className="space-y-6">
            <div className="space-y-4">
              {mockExecutions.map((execution) => (
                <Card key={execution.id} className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <Badge variant="outline" className={getStatusColor(execution.status)}>
                          {getStatusIcon(execution.status)}
                          <span className="ml-1">{execution.status.toUpperCase()}</span>
                        </Badge>
                        <div>
                          <h3 className="text-lg font-semibold text-white">{execution.event}</h3>
                          <p className="text-gray-400 text-sm">{execution.sport} • {execution.selection}</p>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-gray-400 text-sm">{execution.timestamp}</div>
                        <div className="text-white font-medium">{execution.bookmaker}</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                        <div className="text-gray-400 text-xs">Odds</div>
                        <div className="text-[#00d4aa] font-bold text-lg">{execution.odds}</div>
                      </div>
                      
                      <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                        <div className="text-gray-400 text-xs">Stake</div>
                        <div className="text-blue-400 font-bold">{formatCurrency(execution.stake)}</div>
                      </div>
                      
                      <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                        <div className="text-gray-400 text-xs">Execution Time</div>
                        <div className="text-yellow-400 font-bold">{execution.executionTime}s</div>
                      </div>
                      
                      <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                        <div className="text-gray-400 text-xs">
                          {execution.status === 'confirmed' ? 'Profit' : 'Potential Return'}
                        </div>
                        <div className={`font-bold ${
                          execution.status === 'confirmed' ? 'text-green-400' : 
                          execution.status === 'failed' ? 'text-red-400' : 'text-white'
                        }`}>
                          {execution.profit 
                            ? formatCurrency(execution.profit)
                            : formatCurrency(execution.stake * execution.odds)
                          }
                        </div>
                      </div>
                    </div>

                    {execution.status === 'failed' && (
                      <div className="p-3 bg-red-500/20 border border-red-500/20 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <AlertTriangle className="w-4 h-4 text-red-400" />
                          <span className="text-red-400 text-sm">
                            Execution failed: Bookmaker timeout after {execution.executionTime}s
                          </span>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Settings className="w-5 h-5 mr-2" />
                  Execution Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="text-white text-sm font-medium block mb-2">Execution Speed:</label>
                      <Select value={executionSpeed} onValueChange={setExecutionSpeed}>
                        <SelectTrigger className="bg-white/5 border-white/10">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="slow">🐌 Slow (5-10s)</SelectItem>
                          <SelectItem value="medium">⚡ Medium (2-5s)</SelectItem>
                          <SelectItem value="fast">🚀 Fast (1-2s)</SelectItem>
                        </SelectContent>
                      </Select>
                      <p className="text-xs text-gray-400 mt-1">
                        {getSpeedDescription(executionSpeed)}
                      </p>
                    </div>

                    <div>
                      <label className="text-white text-sm font-medium block mb-2">Risk Level:</label>
                      <Select value={riskLevel} onValueChange={setRiskLevel}>
                        <SelectTrigger className="bg-white/5 border-white/10">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">🟢 Low Risk</SelectItem>
                          <SelectItem value="medium">🟡 Medium Risk</SelectItem>
                          <SelectItem value="high">🔴 High Risk</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="text-white text-sm font-medium block mb-2">Max Stake per Bet:</label>
                      <Input
                        type="number"
                        value={maxStake}
                        onChange={(e) => setMaxStake(parseInt(e.target.value) || 0)}
                        className="bg-white/5 border-white/10 text-white"
                        placeholder="Maximum stake amount"
                      />
                    </div>

                    <div>
                      <label className="text-white text-sm font-medium block mb-2">Daily Execution Limit:</label>
                      <Input
                        type="number"
                        value={mockStats.dailyLimit}
                        readOnly
                        className="bg-white/5 border-white/10 text-white"
                      />
                      <p className="text-xs text-gray-400 mt-1">
                        Current usage: {mockStats.usedLimit}/{mockStats.dailyLimit}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10">
                  <Button className="bg-[#00d4aa] hover:bg-[#00c199] text-white">
                    Save Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="bookmakers" className="space-y-6">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Bookmaker Connection Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {['Bet365', 'Pinnacle', 'William Hill', 'Betfair', 'Unibet', 'FanDuel'].map((bookmaker) => (
                    <div key={bookmaker} className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                        <span className="text-white font-medium">{bookmaker}</span>
                      </div>
                      <Badge variant="outline" className="border-green-400 text-green-400">
                        CONNECTED
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}