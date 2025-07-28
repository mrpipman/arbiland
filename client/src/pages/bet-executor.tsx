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

        {/* Recent Executions */}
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

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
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
                    <div className="text-gray-400 text-xs">Profit</div>
                    <div className="text-green-400 font-bold">
                      {formatCurrency(execution.profit || 0)}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}